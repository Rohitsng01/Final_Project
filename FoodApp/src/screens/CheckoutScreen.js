import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Alert, ScrollView,
  TouchableOpacity, StatusBar, Modal, Animated, Easing
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useAddress } from '../context/AddressContext';
import { orderService } from '../services/orderService';
import { paymentService } from '../services/paymentService';

const PAYMENT_METHODS = [
  { key: 'cod', label: 'Cash on Delivery', icon: 'payments', subtitle: 'Pay when you receive' },
  { key: 'upi', label: 'UPI Payment', icon: 'account-balance', subtitle: 'GPay, PhonePe, Paytm' },
  { key: 'card', label: 'Card Payment', icon: 'credit-card', subtitle: 'Credit / Debit card' },
];

const CheckoutScreen = ({ navigation }) => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { isSignedIn, user } = useAuth();
  const { selectedAddress } = useAddress();
  const [loading, setLoading] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('cod');

  // Payment Success Animation State
  const [showSuccessAnim, setShowSuccessAnim] = useState(false);
  const flipAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  // Payment Failure Animation State
  const [showFailureAnim, setShowFailureAnim] = useState(false);
  const [failureMessage, setFailureMessage] = useState('');

  const triggerFailureAnimation = (message) => {
    setFailureMessage(message);
    setShowFailureAnim(true);
    scaleAnim.setValue(0);
    fadeAnim.setValue(0);

    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 6, tension: 40, useNativeDriver: true })
    ]).start(() => {
      // Auto-hide after 3.5 seconds
      setTimeout(() => {
        setShowFailureAnim(curr => {
          if (curr) {
            Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
              setShowFailureAnim(false);
            });
          }
          return curr;
        });
      }, 3500);
    });
  };

  const handleCloseFailure = () => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setShowFailureAnim(false);
    });
  };

  const triggerSuccessAnimation = () => {
    setShowSuccessAnim(true);
    flipAnim.setValue(0);
    scaleAnim.setValue(0);
    fadeAnim.setValue(0);

    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      Animated.timing(flipAnim, { toValue: 1, duration: 500, easing: Easing.bezier(0.4, 0.0, 0.2, 1), useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 40, useNativeDriver: true })
    ]).start(() => {
      setTimeout(() => {
        setShowSuccessAnim(false);
        navigation.navigate('MainApp', { screen: 'Orders' });
      }, 400);
    });
  };

  // COD Success Animation State
  const [showCodAnim, setShowCodAnim] = useState(false);

  const triggerCodAnimation = () => {
    setShowCodAnim(true);
    scaleAnim.setValue(0);
    fadeAnim.setValue(0);

    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 6, tension: 40, useNativeDriver: true })
    ]).start();
  };

  const handleViewOrders = () => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setShowCodAnim(false);
      navigation.navigate('MainApp', { screen: 'Orders' });
    });
  };

  const handleBackToHome = () => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setShowCodAnim(false);
      navigation.navigate('MainApp', { screen: 'Home' });
    });
  };

  const spin = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '180deg', '360deg']
  });

  // Simulator State
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulatingOrder, setSimulatingOrder] = useState(null);
  const [simulatingKey, setSimulatingKey] = useState('');

  // ── LOGIN GUARD ─────────────────────────────────────────────
  if (!isSignedIn) {
    return (
      <View style={styles.guardContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />
        <View style={styles.guardCard}>
          <MaterialIcons name="lock" size={56} color={COLORS.primary} />
          <Text style={styles.guardTitle}>Login Required</Text>
          <Text style={styles.guardSubtitle}>
            Please sign in to place your order and track delivery.
          </Text>
          <TouchableOpacity
            style={styles.guardLoginBtn}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.guardLoginText}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.guardRegisterBtn}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.guardRegisterText}>Create Account</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>
            <Text style={{ color: COLORS.gray400, fontSize: 13 }}>← Back to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const subtotal = getTotalPrice();
  let deliveryFee = 0;
  if (cart.length > 0) {
    deliveryFee = subtotal < 399 ? 30 : 0;
  }
  let discount = 0;
  if (subtotal >= 499) {
    discount = 50;
  }
  const total = subtotal + deliveryFee - discount;

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Add some items before placing an order.');
      return;
    }
    if (!selectedAddress) {
      Alert.alert('Address Required', 'Please select a delivery address.');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.map(item => ({ food: item.id, quantity: item.quantity, price: item.price })),
        totalPrice: total,
        deliveryAddress: selectedAddress.fullAddress || `${selectedAddress.houseNo}, ${selectedAddress.area}, ${selectedAddress.city}`,
        paymentMethod: selectedPayment,
      };
      
      const orderRes = await orderService.createOrder(orderData);
      const createdOrder = orderRes.order;

      // Handle Cash on Delivery
      if (selectedPayment === 'cod') {
        clearCart();
        setLoading(false);
        triggerCodAnimation();
        return;
      }

      // Handle Online Payment (UPI or Card)
      console.log('💳 Initiating Online Payment for Order ID:', createdOrder._id);
      
      // Step 1: Create Razorpay Order on server
      const paymentRes = await paymentService.createPayment(createdOrder._id);
      console.log('💳 Razorpay Order Created:', paymentRes);

      // Step 2: Try to dynamically require react-native-razorpay to prevent compiler crashes
      let RazorpayCheckout = null;
      try {
        RazorpayCheckout = require('react-native-razorpay').default;
      } catch (e) {
        console.log('⚠️ Razorpay native package not linked or not found. Falling back to Sandbox Simulator Modal.');
      }

      // Step 3: Trigger payment gateway (SDK or Simulator fallback)
      if (RazorpayCheckout && paymentRes.key && !paymentRes.isSimulated) {
        // Native SDK Flow
        const options = {
          description: 'Payment for Food Delivery Order',
          image: 'https://via.placeholder.com/150',
          currency: 'INR',
          key: paymentRes.key,
          amount: paymentRes.razorpayOrder.amount,
          name: 'Food Delivery AI App',
          order_id: paymentRes.razorpayOrder.id,
          prefill: {
            email: user?.email || '',
            contact: user?.phone || '',
            name: user?.name || ''
          },
          theme: { color: COLORS.primary }
        };

        RazorpayCheckout.open(options).then(async (data) => {
          console.log('✅ Razorpay Native Success:', data);
          // Step 4: Verify signature on backend
          try {
            await paymentService.verifyPayment({
              razorpay_order_id: data.razorpay_order_id,
              razorpay_payment_id: data.razorpay_payment_id,
              razorpay_signature: data.razorpay_signature
            });
            clearCart();
            triggerSuccessAnimation();
          } catch (verifyErr) {
            triggerFailureAnimation('Payment succeeded but order verification failed. Please contact support.');
          }
        }).catch(async (err) => {
          console.log('❌ Razorpay Native Cancel/Error:', err);
          try {
            await paymentService.failPayment({ razorpay_order_id: paymentRes.razorpayOrder.id });
          } catch (e) {
            console.log('Failed to mark payment as failed:', e);
          }
          triggerFailureAnimation('The online payment transaction was cancelled or failed.');
        }).finally(() => {
          setLoading(false);
        });

      } else {
        // Developer Simulator Fallback Flow
        setSimulatingOrder(paymentRes.razorpayOrder);
        setSimulatingKey(paymentRes.key || 'rzp_test_mock_key_id_5000');
        setShowSimulator(true);
        setLoading(false);
      }

    } catch (error) {
      console.error('Order creation failed:', error);
      triggerFailureAnimation(error?.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  const handleSimulatePayment = async (success) => {
    setShowSimulator(false);
    if (!success) {
      try {
        await paymentService.failPayment({ razorpay_order_id: simulatingOrder.id });
      } catch (e) {
        console.log('Failed to mark payment as failed:', e);
      }
      triggerFailureAnimation('The simulated payment transaction was cancelled by the developer.');
      return;
    }

    setLoading(true);
    try {
      console.log('🎮 Verifying simulated signature for order:', simulatingOrder.id);
      
      const paymentData = {
        razorpay_order_id: simulatingOrder.id,
        razorpay_payment_id: 'pay_mock_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        razorpay_signature: 'sig_mock_' + Math.random().toString(36).substr(2, 9).toUpperCase()
      };

      const verifyRes = await paymentService.verifyPayment(paymentData);
      console.log('🎮 Verification Res:', verifyRes);

      clearCart();
      triggerSuccessAnimation();
    } catch (error) {
      console.error('Simulated verification failed:', error);
      triggerFailureAnimation(error?.message || 'Simulation verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={COLORS.gray700} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* ── USER INFO ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="person" size={18} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Delivering to</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userPhone}>{user?.phone}</Text>
        </View>

        {/* ── ADDRESS ── */}
        <View style={styles.card}>
          <View style={[styles.cardHeader, { justifyContext: 'space-between', justifyContent: 'space-between' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialIcons name="location-on" size={18} color={COLORS.primary} />
              <Text style={styles.cardTitle}>Delivery Address</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('AddressSelection')}>
              <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 13 }}>Change</Text>
            </TouchableOpacity>
          </View>
          {selectedAddress ? (
            <View style={styles.addressSelectedCard}>
              <MaterialIcons name="home" size={20} color={COLORS.primary} />
              <Text style={styles.addressText}>
                {selectedAddress.fullAddress || `${selectedAddress.houseNo}, ${selectedAddress.area}, ${selectedAddress.city}`}
              </Text>
            </View>
          ) : (
            <TouchableOpacity 
              style={{ alignItems: 'center', paddingVertical: 12 }} 
              onPress={() => navigation.navigate('AddressSelection')}
            >
              <Text style={{ color: COLORS.primary, fontWeight: '600' }}>+ Add Delivery Address</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ── ORDER ITEMS ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="receipt" size={18} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Order Summary ({cart.length} items)</Text>
          </View>
          {cart.map(item => (
            <View key={item.id} style={styles.orderItem}>
              <View style={styles.orderItemLeft}>
                <View style={styles.qtyBadge}>
                  <Text style={styles.qtyBadgeText}>{item.quantity}</Text>
                </View>
                <Text style={styles.orderItemName} numberOfLines={1}>{item.name}</Text>
              </View>
              <Text style={styles.orderItemPrice}>₹{(item.price * item.quantity).toFixed(0)}</Text>
            </View>
          ))}
        </View>

        {/* ── PAYMENT METHOD ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="payment" size={18} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Payment Method</Text>
          </View>
          {PAYMENT_METHODS.map(pm => (
            <TouchableOpacity
              key={pm.key}
              style={[styles.paymentOption, selectedPayment === pm.key && styles.paymentSelected]}
              onPress={() => setSelectedPayment(pm.key)}
            >
              <View style={[styles.paymentIcon, selectedPayment === pm.key && styles.paymentIconActive]}>
                <MaterialIcons name={pm.icon} size={20} color={selectedPayment === pm.key ? COLORS.white : COLORS.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.paymentLabel, selectedPayment === pm.key && { color: COLORS.primary }]}>{pm.label}</Text>
                <Text style={styles.paymentSub}>{pm.subtitle}</Text>
              </View>
              <MaterialIcons
                name={selectedPayment === pm.key ? 'radio-button-checked' : 'radio-button-unchecked'}
                size={20}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* ── BILL SUMMARY ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="summarize" size={18} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Bill Details</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Item Total</Text>
            <Text style={styles.billValue}>₹{subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Delivery Fee</Text>
            <Text style={[styles.billValue, deliveryFee === 0 && { color: '#10B981' }]}>
              {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
            </Text>
          </View>
          {deliveryFee > 0 && cart.length > 0 && (
             <Text style={{ fontSize: 11, color: COLORS.gray500, textAlign: 'right', marginTop: -2, marginBottom: 4 }}>
               Add ₹{399 - subtotal} more for FREE delivery
             </Text>
          )}
          {discount > 0 && (
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: '#10B981' }]}>Discount Applied</Text>
              <Text style={[styles.billValue, { color: '#10B981' }]}>-₹{discount}</Text>
            </View>
          )}
          <View style={[styles.billRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>To Pay</Text>
            <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
          </View>
          {discount > 0 && (
             <View style={{ backgroundColor: '#D1FAE5', padding: 8, borderRadius: 8, marginTop: 12, alignItems: 'center' }}>
               <Text style={{ color: '#059669', fontSize: 13, fontWeight: '600' }}>
                 You saved ₹{discount + (deliveryFee === 0 ? 30 : 0)} 🎉
               </Text>
             </View>
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── PLACE ORDER FOOTER ── */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerTotal}>₹{total.toFixed(2)}</Text>
          <Text style={styles.footerSub}>Total payable</Text>
        </View>
        <TouchableOpacity
          style={[styles.placeOrderBtn, loading && { opacity: 0.7 }]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          <Text style={styles.placeOrderText}>
            {loading ? 'Placing Order…' : 'Place Order →'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── STUNNING GLASSMORPHIC SIMULATOR MODAL ── */}
      <Modal
        visible={showSimulator}
        transparent={true}
        animationType="slide"
        onRequestClose={() => handleSimulatePayment(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.simulatorCard}>
            {/* Ambient Background Circles for Glassmorphism */}
            <View style={[styles.glowCircle, { backgroundColor: COLORS.primary, top: -20, left: -20 }]} />
            <View style={[styles.glowCircle, { backgroundColor: '#10B981', bottom: -20, right: -20 }]} />

            <View style={styles.glassContainer}>
              <View style={styles.simulatorHeader}>
                <View style={styles.simBadge}>
                  <Text style={styles.simBadgeText}>DEVELOPER SANDBOX MODE</Text>
                </View>
                <Text style={styles.simulatorTitle}>Razorpay Checkout</Text>
                <Text style={styles.simulatorSubtitle}>Testing Secure Payment Simulator</Text>
              </View>

              <View style={styles.simDivider} />

              <View style={styles.simDetails}>
                <View style={styles.simDetailRow}>
                  <Text style={styles.simLabel}>Merchant:</Text>
                  <Text style={styles.simValue}>Food Delivery AI App Ltd</Text>
                </View>
                <View style={styles.simDetailRow}>
                  <Text style={styles.simLabel}>Order Reference:</Text>
                  <Text style={styles.simValueCode}>{simulatingOrder?.id || 'order_mock_XXXX'}</Text>
                </View>
                <View style={styles.simDetailRow}>
                  <Text style={styles.simLabel}>Amount:</Text>
                  <Text style={styles.simPrice}>₹{(simulatingOrder?.amount ? (simulatingOrder.amount / 100).toFixed(2) : total.toFixed(2))}</Text>
                </View>
                <View style={styles.simDetailRow}>
                  <Text style={styles.simLabel}>Razorpay Key:</Text>
                  <Text style={styles.simValueCode}>{simulatingKey}</Text>
                </View>
              </View>

              <View style={styles.simDivider} />

              <Text style={styles.simChooseTitle}>Simulate Payment Outcome</Text>
              
              <View style={styles.simActions}>
                <TouchableOpacity
                  style={[styles.simButton, styles.simButtonSuccess]}
                  onPress={() => handleSimulatePayment(true)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons name="check-circle" size={20} color={COLORS.white} />
                  <Text style={styles.simButtonText}>Simulate Success</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.simButton, styles.simButtonFail]}
                  onPress={() => handleSimulatePayment(false)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons name="cancel" size={20} color={COLORS.white} />
                  <Text style={styles.simButtonText}>Simulate Cancel</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.simHelpText}>
                This simulator bypasses native CocoaPods/Gradle linking dependencies for testing checkouts cleanly in simulated environments.
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* SUCCESS ANIMATION OVERLAY */}
      <Modal visible={showSuccessAnim} transparent animationType="none">
        <Animated.View style={[styles.successOverlay, { opacity: fadeAnim }]}>
          <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.85)" />
          
          <Animated.View style={[styles.coinContainer, { transform: [{ rotateY: spin }] }]}>
            <View style={styles.coin}>
              <Text style={styles.coinText}>₹</Text>
            </View>
          </Animated.View>

          <Animated.View style={[styles.checkContainer, { transform: [{ scale: scaleAnim }] }]}>
            <MaterialIcons name="check-circle" size={80} color="#4CAF50" />
            <Text style={styles.successText}>Payment Successful</Text>
            <Text style={styles.successSubtext}>Your order is confirmed!</Text>
          </Animated.View>
        </Animated.View>
      </Modal>

      {/* FAILURE ANIMATION OVERLAY */}
      <Modal visible={showFailureAnim} transparent animationType="none">
        <Animated.View style={[styles.failureOverlay, { opacity: fadeAnim }]}>
          <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.85)" />
          
          <Animated.View style={[styles.crossContainer, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.errorIconCircle}>
              <MaterialIcons name="close" size={48} color={COLORS.white} />
            </View>
            <Text style={styles.failureText}>Payment Failed</Text>
            <Text style={styles.failureSubtext}>{failureMessage || 'The transaction was cancelled or failed.'}</Text>
            
            <TouchableOpacity 
              style={styles.retryBtn} 
              onPress={handleCloseFailure}
              activeOpacity={0.8}
            >
              <Text style={styles.retryBtnText}>Try Again</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </Modal>

      {/* COD SUCCESS ANIMATION OVERLAY */}
      <Modal visible={showCodAnim} transparent animationType="none">
        <Animated.View style={[styles.codOverlay, { opacity: fadeAnim }]}>
          <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.85)" />
          
          <Animated.View style={[styles.codContainer, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.codIconCircle}>
              <MaterialIcons name="delivery-dining" size={48} color={COLORS.white} />
            </View>
            <Text style={styles.codTitle}>Order Placed!</Text>
            <Text style={styles.codSubtext}>
              Your order has been placed successfully via Cash on Delivery.
            </Text>
            
            <View style={styles.estimateBadge}>
              <MaterialIcons name="schedule" size={16} color="#10B981" />
              <Text style={styles.estimateText}>Estimated delivery: 30-45 mins</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.codViewOrdersBtn} 
              onPress={handleViewOrders}
              activeOpacity={0.8}
            >
              <Text style={styles.codBtnText}>View Orders</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.codBackHomeBtn} 
              onPress={handleBackToHome}
              activeOpacity={0.8}
            >
              <Text style={styles.codBackHomeBtnText}>Back to Home</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </Modal>

    </View>
  );
};

const styles = StyleSheet.create({
  // ── LOGIN GUARD ──────────────────────────────────────
  guardContainer: {
    flex: 1, backgroundColor: '#0A0A1A',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  guardCard: {
    backgroundColor: COLORS.white, borderRadius: 24,
    padding: 32, alignItems: 'center', width: '100%', gap: 12, ...SHADOWS.large,
  },
  guardTitle: { fontSize: 22, fontWeight: '800', color: COLORS.gray900 },
  guardSubtitle: { fontSize: 14, color: COLORS.gray500, textAlign: 'center', lineHeight: 20 },
  guardLoginBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14,
    paddingVertical: 14, width: '100%', alignItems: 'center',
  },
  guardLoginText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  guardRegisterBtn: {
    borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: 14,
    paddingVertical: 13, width: '100%', alignItems: 'center',
  },
  guardRegisterText: { color: COLORS.primary, fontSize: 16, fontWeight: '700' },

  // ── MAIN ────────────────────────────────────────────
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.white, paddingTop: 44, paddingBottom: 14,
    paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.gray100, justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.gray900 },

  body: { flex: 1 },
  card: {
    backgroundColor: COLORS.white, borderRadius: 16, marginHorizontal: 16,
    marginTop: 14, padding: 16, ...SHADOWS.small,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.gray900 },

  // User
  userName: { fontSize: 16, fontWeight: '700', color: COLORS.gray900 },
  userPhone: { fontSize: 13, color: COLORS.gray500 },

  // Address
  addressOption: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10,
    borderRadius: 10, paddingHorizontal: 4,
  },
  addressSelected: { backgroundColor: '#E8F5E9' },
  addressText: { fontSize: 13, color: COLORS.gray700, flex: 1 },
  noAddressText: { fontSize: 13, color: COLORS.gray400, fontStyle: 'italic' },
  addressSelectedCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 12,
    backgroundColor: '#F3F4F6', borderRadius: 12, marginTop: 8
  },

  // Order items
  orderItem: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 8,
    borderBottomWidth: 0.5, borderBottomColor: COLORS.gray200,
  },
  orderItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  qtyBadge: {
    width: 22, height: 22, borderRadius: 6,
    backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center',
  },
  qtyBadgeText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  orderItemName: { fontSize: 13, color: COLORS.gray700, flex: 1 },
  orderItemPrice: { fontSize: 13, fontWeight: '700', color: COLORS.gray900 },

  // Payment
  paymentOption: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12, borderRadius: 12, paddingHorizontal: 4,
  },
  paymentSelected: { backgroundColor: '#E8F5E9' },
  paymentIcon: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center',
  },
  paymentIconActive: { backgroundColor: COLORS.primary },
  paymentLabel: { fontSize: 14, fontWeight: '600', color: COLORS.gray800 },
  paymentSub: { fontSize: 11, color: COLORS.gray400 },

  // Bill
  billRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  billLabel: { fontSize: 13, color: COLORS.gray500 },
  billValue: { fontSize: 13, color: COLORS.gray700, fontWeight: '500' },
  totalRow: {
    borderTopWidth: 1, borderTopColor: COLORS.gray200,
    marginTop: 4, paddingTop: 10,
  },
  totalLabel: { fontSize: 15, fontWeight: '700', color: COLORS.gray900 },
  totalValue: { fontSize: 17, fontWeight: '800', color: COLORS.primary },

  // Footer
  footer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.white, paddingHorizontal: 20, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: COLORS.gray200, ...SHADOWS.large,
  },
  footerTotal: { fontSize: 20, fontWeight: '800', color: COLORS.gray900 },
  footerSub: { fontSize: 11, color: COLORS.gray400 },
  placeOrderBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14,
    paddingHorizontal: 28, paddingVertical: 14,
  },
  placeOrderText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },

  // Simulator Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 5, 15, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  simulatorCard: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  glowCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.25,
  },
  glassContainer: {
    padding: 24,
    backgroundColor: 'rgba(10, 10, 26, 0.95)',
  },
  simulatorHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  simBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  simBadgeText: {
    color: '#F59E0B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  simulatorTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  simulatorSubtitle: {
    color: COLORS.gray400,
    fontSize: 12,
  },
  simDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 16,
  },
  simDetails: {
    gap: 10,
    marginBottom: 16,
  },
  simDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  simLabel: {
    color: COLORS.gray400,
    fontSize: 13,
  },
  simValue: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  simValueCode: {
    color: '#3B82F6',
    fontSize: 12,
    fontFamily: 'monospace',
    fontWeight: '700',
  },
  simPrice: {
    color: '#10B981',
    fontSize: 16,
    fontWeight: '800',
  },
  simChooseTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  simActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  simButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
  },
  simButtonSuccess: {
    backgroundColor: '#10B981',
  },
  simButtonFail: {
    backgroundColor: '#EF4444',
  },
  simButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  simHelpText: {
    color: COLORS.gray500,
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 10,
  },
  
  // Success Animation Styles
  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coinContainer: {
    marginBottom: 40,
  },
  coin: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 6,
    borderColor: '#FDB813',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  coinText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#B8860B',
  },
  checkContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  successText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
  },
  successSubtext: {
    color: '#A0A0A0',
    fontSize: 16,
    marginTop: 8,
  },
  failureOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crossContainer: {
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#1E1E2E',
    borderRadius: 24,
    width: '80%',
    maxWidth: 320,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  errorIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  failureText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  failureSubtext: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 18,
  },
  retryBtn: {
    backgroundColor: '#EF4444',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 24,
    width: '100%',
    alignItems: 'center',
  },
  retryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  codOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  codContainer: {
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#1E1E2E',
    borderRadius: 24,
    width: '80%',
    maxWidth: 320,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  codIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  codTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  codSubtext: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 18,
  },
  estimateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 14,
  },
  estimateText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '600',
  },
  codViewOrdersBtn: {
    backgroundColor: '#10B981',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 24,
    width: '100%',
    alignItems: 'center',
  },
  codBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  codBackHomeBtn: {
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 11,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  codBackHomeBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});

export default CheckoutScreen;
