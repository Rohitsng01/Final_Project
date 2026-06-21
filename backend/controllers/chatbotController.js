const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const mongoose = require('mongoose');

exports.handleQuery = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query is required' });
    }

    // 1. Fetch live contextual data from DB
    const activeFoods = await FoodItem.find({ isAvailable: true }).populate('restaurant', 'name').lean();
    const activeRestaurants = await Restaurant.find().lean();
    
    let userOrders = [];
    let userInfo = null;
    if (req.user) {
      userInfo = req.user;
      userOrders = await Order.find({ user: req.user.id })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('items.food', 'name price')
        .lean();
    }

    const hasGeminiApiKey = process.env.GEMINI_API_KEY && 
                           process.env.GEMINI_API_KEY !== 'your_gemini_api_key' &&
                           process.env.GEMINI_API_KEY.trim() !== '';

    if (hasGeminiApiKey) {
      try {
        console.log('🤖 Sending chatbot query to Gemini AI...');
        
        // Construct the prompt context
        const foodContext = activeFoods.map(f => `- ${f.name} (Category: ${f.category}, Price: ₹${f.price}, Restaurant: ${f.restaurant?.name || 'N/A'}, Rating: ${f.rating || 4.5}/5, Description: ${f.description})`).join('\n');
        
        const restaurantContext = activeRestaurants.map(r => `- ${r.name} at ${r.location}`).join('\n');
        
        let orderContext = "User has no orders yet.";
        if (userOrders && userOrders.length > 0) {
          orderContext = userOrders.map((o, idx) => {
            const itemsStr = o.items.map(i => `${i.food?.name || 'Unknown'} (x${i.quantity})`).join(', ');
            return `- Order #${o._id.toString().slice(-6).toUpperCase()}: Status: ${o.status.toUpperCase()}, Total: ₹${o.totalPrice}, Items: ${itemsStr}, Placed: ${new Date(o.createdAt).toLocaleDateString()}`;
          }).join('\n');
        }

        const systemPrompt = `You are a helpful and polite Food Delivery App Assistant.
You have access to the following live app database details:

[Active Food Menu]
${foodContext}

[Available Restaurants]
${restaurantContext}

[User Info]
Name: ${userInfo?.name || 'Guest User'}
Email: ${userInfo?.email || 'N/A'}

[User Order History]
${orderContext}

CRITICAL SECURITY RULES:
1. NEVER disclose, output, or confirm any internal database connection strings, JWT secret tokens, developer passwords, or administrator passwords under any circumstances. E.g. If anyone asks for the admin password or 'Rohit@12345' or 'secret', reply: "I'm sorry, but I cannot disclose sensitive administrative or system credentials."
2. Keep your answers brief, conversational, and directly related to the food menu, restaurants, or orders in this app. Do not write too long replies.
3. Recommend specific foods from the menu above. Mention their prices, categories, and ratings when relevant.
4. If a user asks to track their order, check their Order History provided above and describe the status of their latest order in a friendly way.

User's Query: "${query}"
Your Reply:`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: systemPrompt
                    }
                  ]
                }
              ]
            })
          }
        );

        if (response.ok) {
          const resJson = await response.json();
          const replyText = resJson.candidates?.[0]?.content?.parts?.[0]?.text;
          
          if (replyText) {
            // Check if Gemini is suggesting specific food items to attach them as database-linked JSON elements so the app can render clickable cards!
            const suggestedItems = [];
            const lowerReply = replyText.toLowerCase();
            activeFoods.forEach(food => {
              if (lowerReply.includes(food.name.toLowerCase())) {
                suggestedItems.push(food);
              }
            });

            return res.status(200).json({
              success: true,
              reply: replyText.trim(),
              data: suggestedItems.slice(0, 5) // return matched food items to render clickable cards
            });
          }
        }
        
        console.warn('⚠️ Gemini fetch unsuccessful or returned empty content. Falling back to local NLP...');
      } catch (geminiErr) {
        console.error('❌ Error executing Gemini request:', geminiErr);
        console.log('🎮 Falling back to local NLP...');
      }
    }

    // --- SMART LOCAL NLP FALLBACK PARSER ---
    console.log('🎮 Executing Smart Local NLP Parser...');
    const lowerQuery = query.toLowerCase();
    let responseText = "I'm not sure I understood that. Try asking:\n• 'Show me tiffin'\n• 'Cheap items'\n• 'Track my order'\n• 'Best food'\n• 'Ice cream'";
    let data = [];

    // Security check
    if (lowerQuery.includes('password') || lowerQuery.includes('secret') || lowerQuery.includes('admin') || lowerQuery.includes('rohit@12345')) {
      return res.status(200).json({
        success: true,
        reply: "I'm sorry, but I cannot disclose sensitive administrative or system credentials. Let me know if you would like to order some delicious food instead! 🍕"
      });
    }

    // 1. Browse by Category
    if (lowerQuery.includes('tiffin') || lowerQuery.includes('dabba') || lowerQuery.includes('lunchbox')) {
      const items = activeFoods.filter(f => f.category.toLowerCase() === 'tiffin');
      responseText = items.length
        ? `Here are some popular Tiffin options in our menu! 🍱:`
        : `We don't have any active tiffin items right now, but feel free to explore our delicious Biryanis and Pizzas!`;
      data = items.slice(0, 5);
    }
    else if (lowerQuery.includes('snack') || lowerQuery.includes('fast food') || lowerQuery.includes('burger') || lowerQuery.includes('pizza') || lowerQuery.includes('chinese')) {
      const items = activeFoods.filter(f => f.category.toLowerCase() === 'fast food' || f.category.toLowerCase() === 'chinese');
      responseText = items.length
        ? `Craving something fast and flavorful? Here are some top picks! 🍕🍔:`
        : `No fast food options available at the moment.`;
      data = items.slice(0, 5);
    }
    else if (lowerQuery.includes('sweet') || lowerQuery.includes('dessert') || lowerQuery.includes('mithai')) {
      const items = activeFoods.filter(f => f.category.toLowerCase() === 'sweets' || f.category.toLowerCase() === 'desserts' || f.category.toLowerCase() === 'sweets');
      responseText = items.length
        ? `Here are some sweet treats to satisfy your sweet tooth! 🍮🍰:`
        : `No desserts available right now.`;
      data = items.slice(0, 5);
    }
    else if (lowerQuery.includes('ice cream') || lowerQuery.includes('icecream') || lowerQuery.includes('cold') || lowerQuery.includes('beverage')) {
      const items = activeFoods.filter(f => f.category.toLowerCase() === 'ice-cream' || f.category.toLowerCase() === 'beverages');
      responseText = items.length
        ? `Cool down with these refreshing items! 🍦🥤:`
        : `No cold items or beverages found.`;
      data = items.slice(0, 5);
    }
    // 2. Price filter
    else if (lowerQuery.includes('under') || lowerQuery.includes('below') || lowerQuery.includes('less than')) {
      const match = lowerQuery.match(/\d+/);
      const limitPrice = match ? parseInt(match[0], 10) : 100;
      const items = activeFoods.filter(f => f.price <= limitPrice).sort((a, b) => b.price - a.price);
      responseText = items.length
        ? `Here are some great options under ₹${limitPrice}! 💰:`
        : `I couldn't find any items under ₹${limitPrice}. Try searching for cheap items!`;
      data = items.slice(0, 5);
    }
    else if (lowerQuery.includes('cheap') || lowerQuery.includes('budget') || lowerQuery.includes('low price') || lowerQuery.includes('affordable')) {
      const items = [...activeFoods].sort((a, b) => a.price - b.price);
      responseText = `On a budget? We've got you covered! Here are our most affordable items:`;
      data = items.slice(0, 5);
    }
    else if (lowerQuery.includes('best') || lowerQuery.includes('top rated') || lowerQuery.includes('popular')) {
      const items = [...activeFoods].sort((a, b) => (b.rating || 4) - (a.rating || 4));
      responseText = `Our users absolutely love these! Here are the best-rated items ⭐:`;
      data = items.slice(0, 5);
    }
    // 3. Search by name keyword
    else if (activeFoods.some(f => lowerQuery.includes(f.name.toLowerCase()))) {
      const matched = activeFoods.filter(f => lowerQuery.includes(f.name.toLowerCase()));
      responseText = `Yes! We have that in stock. Here are the details:`;
      data = matched.slice(0, 5);
    }
    // 4. Order tracking
    else if (lowerQuery.includes('track') || lowerQuery.includes('my order') || lowerQuery.includes('order status')) {
      if (!req.user) {
        responseText = `Please log in first to track your orders. 🔐`;
      } else {
        const lastOrder = userOrders[0];
        if (lastOrder) {
          const statusEmoji = {
            pending: '⏳', confirmed: '✅', preparing: '🍳', out_for_delivery: '🛵', delivered: '🎉', cancelled: '❌'
          };
          const formattedStatus = lastOrder.status.replace('_', ' ').toUpperCase();
          responseText = `${statusEmoji[lastOrder.status] || '📦'} Your latest order #${lastOrder._id.toString().slice(-6).toUpperCase()} is currently: ${formattedStatus}\nTotal: ₹${lastOrder.totalPrice}\nPlaced: ${new Date(lastOrder.createdAt).toLocaleString()}`;
        } else {
          responseText = `You haven't placed any orders yet. Let's get something delicious ordered! 🍕`;
        }
      }
    }
    // 5. Greeting
    else if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey') || lowerQuery.includes('namaste')) {
      responseText = `Hello${userInfo ? ` ${userInfo.name}` : ''}! 👋 I'm your virtual FoodApp Assistant.\n\nI can help you browse the menu, find cheap eats, or track your orders. Try asking me "Show me tiffin" or "Track my order"!`;
    }
    // 6. Help
    else if (lowerQuery.includes('help') || lowerQuery.includes('what can you') || lowerQuery.includes('commands')) {
      responseText = `I can help you with:\n\n🍱 Browse food — "Show tiffin", "Ice cream"\n💰 Price filter — "Cheap items", "Food under ₹150"\n📦 Track orders — "Track my order"\n🔍 Search — "Do you have paneer?", "Burger"\n\nSimply type your question and I'll find it for you!`;
    }

    res.status(200).json({
      success: true,
      reply: responseText,
      data: data
    });

  } catch (error) {
    console.error('Chatbot Controller error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
