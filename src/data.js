// 4 BMI categories × 3 diet preferences — specific plans per category

export const PLANS = {

  // ── UNDERWEIGHT (BMI < 18.5) ─────────────────────────────────────────────
  // Goal: gain weight healthily with calorie-dense, nutrient-rich foods
  underweight: {
    label: 'Underweight',
    color: '#67e8f9',
    range: 'Below 18.5',
    advice: 'Your BMI is below the healthy range. You need to gain weight gradually with calorie-dense, nutrient-rich foods. Focus on increasing meal frequency and adding healthy fats and proteins.',

    veg: {
      description: 'High-calorie vegetarian plan focused on healthy weight gain through dairy, legumes, nuts, and whole grains.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            'Banana peanut butter smoothie with full-fat milk (300ml)',
            'Multigrain toast (2 slices) with avocado & cheese',
            'Paneer bhurji (50g paneer) with 1 chapati',
            'Handful of almonds & cashews'
          ],
          kcal: 580
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            '2½ cups cooked rice or 3 chapati with ghee',
            'Dal makhani (protein + healthy fat)',
            'Paneer sabzi or malai kofta',
            'Mixed vegetable raita (full-fat curd)',
            'Salad with olive oil dressing'
          ],
          kcal: 780
        },
        {
          name: 'Dinner', time: '8:00 PM',
          items: [
            'Vegetable biryani (2 cups) with saffron & ghee',
            'Rajma or chickpea curry (protein & iron)',
            '2 chapati with butter',
            'Warm full-fat milk with turmeric & honey before sleep'
          ],
          kcal: 700
        }
      ],
      snacks: ['Mid-morning: Greek yogurt with granola & honey', 'Evening: Peanut butter toast + banana'],
      avoid: ['Skipping meals', 'Diet/zero-calorie foods', 'Excess caffeine', 'Highly spicy food (reduces appetite)'],
      tips: [
        'Eat every 2–3 hours — 5 to 6 meals a day',
        'Add ghee, olive oil, or nut butter to meals for extra calories',
        'Include strength training 3x per week to build muscle mass',
        'Track calories — aim for 300–500 kcal above your daily needs'
      ]
    },

    nonveg: {
      description: 'High-calorie non-veg plan using eggs, chicken, and fish to build lean muscle mass and healthy weight.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            '3 whole eggs — scrambled with butter & cheese',
            '2 slices whole-wheat toast',
            'Full-fat banana milkshake (1 banana + milk + peanut butter)',
            'A handful of walnuts'
          ],
          kcal: 620
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Chicken curry (150g) with 2½ cups rice',
            'Fish fry (1 piece) or egg masala (2 eggs)',
            'Mixed salad with olive oil & lime dressing',
            'Buttermilk or lassi'
          ],
          kcal: 820
        },
        {
          name: 'Dinner', time: '8:00 PM',
          items: [
            'Mutton or chicken biryani (2 cups)',
            'Egg curry (2 eggs) or grilled fish',
            '2 chapati with butter',
            'Vegetable soup with cream'
          ],
          kcal: 750
        }
      ],
      snacks: ['Mid-morning: 2 boiled eggs + whole-wheat crackers', 'Evening: Tuna sandwich on multigrain bread'],
      avoid: ['Ultra-processed meats (nuggets, sausages)', 'Diet sodas', 'Skipping meals', 'Excess alcohol'],
      tips: [
        'Prioritise protein at every meal — eggs, chicken, fish',
        'Eat within 30 minutes of waking up',
        'Add nut butter or cream to smoothies for extra calories',
        'Strength train regularly to convert calories to muscle'
      ]
    },

    vegan: {
      description: 'Calorie-dense whole-food vegan plan using nuts, seeds, legumes, and healthy oils for sustainable weight gain.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            'Oat milk smoothie with banana, almond butter & chia seeds',
            'Whole-wheat toast (2 slices) with hummus & avocado',
            'Coconut yogurt with granola, berries & hemp seeds',
            'Handful of cashews & dried mango'
          ],
          kcal: 560
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Brown rice (2 cups) with tofu stir-fry in sesame oil',
            'Lentil & sweet potato curry (high in calories & protein)',
            'Avocado & chickpea salad with olive oil',
            'Coconut milk chai or soy milk'
          ],
          kcal: 740
        },
        {
          name: 'Dinner', time: '8:00 PM',
          items: [
            'Chickpea & spinach curry with 2 roti',
            'Peanut butter noodle stir-fry with vegetables',
            'Lentil soup with coconut cream',
            'Almond milk with dates & ashwagandha before sleep'
          ],
          kcal: 680
        }
      ],
      snacks: ['Mid-morning: Peanut butter banana wrap', 'Evening: Trail mix (nuts, seeds, dried fruit)'],
      avoid: ['Processed vegan junk food (chips, vegan cookies)', 'Calorie restriction', 'Excessive raw salads only', 'Skipping meals'],
      tips: [
        'Use calorie-dense foods: avocado, nut butters, coconut, seeds',
        'Cook with olive oil, sesame oil, or coconut oil',
        'Supplement B12, vitamin D, and iron',
        'Eat every 3 hours — your body needs consistent fuel'
      ]
    }
  },

  // ── NORMAL WEIGHT (BMI 18.5–24.9) ────────────────────────────────────────
  // Goal: maintain current weight with balanced nutrition
  normal: {
    label: 'Normal Weight',
    color: '#34d399',
    range: '18.5 – 24.9',
    advice: 'Your BMI is in the healthy range. Maintain it with a balanced diet, regular activity, and consistent habits. Avoid extremes — focus on sustainable, wholesome eating.',

    veg: {
      description: 'Balanced vegetarian plan to maintain a healthy weight with proper macronutrients, variety, and portion control.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            'Rolled oats (50g) with low-fat milk, sliced banana & chia seeds',
            'Whole-wheat toast (1 slice) with peanut butter',
            'Low-fat yogurt (small bowl)',
            'Green tea or black coffee (no sugar)'
          ],
          kcal: 420
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            '2 chapati or 1 cup cooked rice',
            'Dal (moong or toor) or legume curry',
            'Seasonal sabzi with minimal oil',
            'Cucumber & tomato salad with lemon',
            'Low-fat curd (1 small bowl)'
          ],
          kcal: 530
        },
        {
          name: 'Dinner', time: '7:30 PM',
          items: [
            '1–2 chapati with sabzi',
            'Light dal or lentil soup',
            'Stir-fried vegetables with minimal oil',
            'Salad with lemon & herbs'
          ],
          kcal: 460
        }
      ],
      snacks: ['Mid-morning: 1 seasonal fruit + 10–12 almonds', 'Evening: Sprouts chaat or makhana (fox nuts)'],
      avoid: ['Refined sugar & sweets', 'Deep-fried snacks', 'Packaged processed foods', 'Sugary beverages', 'Late-night heavy meals'],
      tips: [
        'Eat your largest meal at lunch, lightest at dinner',
        'Aim for 30 min of moderate activity (walk, yoga, cycling) daily',
        'Drink 2–2.5 L water — staying hydrated supports metabolism',
        'Include all food groups — don\'t eliminate any macronutrient'
      ]
    },

    nonveg: {
      description: 'Balanced non-veg plan with lean proteins, complex carbs, and vegetables to sustain a healthy weight.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            '2 boiled eggs or vegetable omelette (2 eggs)',
            'Whole-wheat toast (2 slices)',
            'A glass of low-fat milk or buttermilk',
            'A seasonal fruit (apple, guava, or orange)'
          ],
          kcal: 450
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Grilled chicken breast (100g) — no skin',
            '1 cup brown rice or 2 chapati',
            'Mixed vegetable sabzi',
            'Green salad with lime dressing',
            'Buttermilk or thin curd'
          ],
          kcal: 570
        },
        {
          name: 'Dinner', time: '7:30 PM',
          items: [
            'Grilled fish (100g) or light chicken curry',
            '2 chapati or small portion rice',
            'Vegetable soup',
            'Large green salad'
          ],
          kcal: 490
        }
      ],
      snacks: ['Mid-morning: 1 boiled egg + a fruit', 'Evening: Grilled fish tikka or chicken tikka (small portion)'],
      avoid: ['Processed meats (salami, sausages, nuggets)', 'Fried chicken', 'Refined carbs & white bread', 'Sugary drinks & alcohol'],
      tips: [
        'Choose grilled, steamed, or baked over fried every time',
        'Portion control is key — use a smaller plate',
        'Walk 30 min after lunch or dinner',
        'Eat lean protein (chicken, fish, eggs) at every meal'
      ]
    },

    vegan: {
      description: 'Nutritionally complete vegan plan with whole grains, legumes, and plant proteins for balanced weight maintenance.',
      meals: [
        {
          name: 'Breakfast', time: '7:30 AM',
          items: [
            'Smoothie bowl: oat milk, banana, frozen berries, flaxseeds',
            'Whole-wheat toast (1 slice) with avocado',
            'Black coffee or green tea (no sugar)'
          ],
          kcal: 400
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Brown rice (¾ cup) with tofu & vegetable stir-fry',
            'Lentil or moong dal soup',
            'Mixed salad with tahini-lemon dressing',
            'Soy milk or oat milk (plain)'
          ],
          kcal: 530
        },
        {
          name: 'Dinner', time: '7:30 PM',
          items: [
            'Vegetable & chickpea curry with 2 chapati',
            'Miso soup or clear vegetable broth',
            'Cucumber, carrot & cabbage salad'
          ],
          kcal: 470
        }
      ],
      snacks: ['Mid-morning: Apple + almond butter', 'Evening: Roasted chickpeas or edamame'],
      avoid: ['Processed vegan snacks & mock meats', 'Excess refined sugar', 'White bread & maida', 'Soda & packaged juice'],
      tips: [
        'Supplement B12, vitamin D, omega-3 (algae-based), and iron',
        'Eat a variety of whole grains, legumes, and vegetables daily',
        'Include fermented foods: kombucha, tempeh, miso for gut health',
        'Stay active — yoga, cycling, or swimming 4–5x per week'
      ]
    }
  },

  // ── OVERWEIGHT (BMI 25–29.9) ──────────────────────────────────────────────
  // Goal: moderate calorie reduction, increase activity, reduce processed food
  overweight: {
    label: 'Overweight',
    color: '#f59e0b',
    range: '25.0 – 29.9',
    advice: 'Your BMI is above the healthy range. Focus on reducing portion sizes, cutting processed and fried foods, and increasing daily activity. Aim for a moderate deficit — not a crash diet.',

    veg: {
      description: 'Calorie-controlled vegetarian plan with high fibre, low oil, and filling whole foods to support gradual weight loss.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            'Vegetable oats upma (cooked in ½ tsp oil) — 1 bowl',
            'Low-fat yogurt (1 small bowl) with flaxseeds',
            'Green tea (no sugar)',
            'A small papaya or guava'
          ],
          kcal: 340
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            '1–2 multigrain chapati (no butter)',
            'Palak, lauki, or bhindi sabzi (steamed, low oil)',
            'Moong dal (light, less oil)',
            'Large salad: cucumber, tomato, onion with lemon',
            'Thin buttermilk (no sugar)'
          ],
          kcal: 440
        },
        {
          name: 'Dinner', time: '7:00 PM',
          items: [
            '1 chapati or small portion brown rice',
            'Clear vegetable soup (low sodium)',
            'Steamed or sautéed greens (spinach, broccoli)',
            'Salad with lemon & cumin dressing'
          ],
          kcal: 360
        }
      ],
      snacks: ['Mid-morning: Raw cucumber + carrot + lime water', 'Evening: Makhana (1 cup, dry roasted) or 1 small fruit'],
      avoid: ['Rice in excess (limit to ½ cup)', 'Sweets, mithai, ladoo', 'Deep-fried pakoras, samosas', 'Excess cheese & paneer', 'Packaged fruit juices', 'White bread & maida products'],
      tips: [
        'Create a 300–500 kcal daily deficit through diet + activity',
        'Eat dinner at least 2 hours before sleeping',
        'Do 45 min of cardio (brisk walk, cycling) 4–5x per week',
        'Drink water before every meal — reduces appetite naturally'
      ]
    },

    nonveg: {
      description: 'Calorie-controlled non-veg plan using lean proteins and vegetables to promote gradual fat loss.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            '2 egg-white omelette with vegetables (no yolk for lower fat)',
            '1 slice whole-wheat toast',
            'Green tea (no sugar)',
            'A small guava or orange'
          ],
          kcal: 350
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Grilled chicken (80g) — no skin, no frying',
            '2 multigrain chapati (no butter)',
            'Steamed mixed vegetables',
            'Large salad with mustard-lemon dressing',
            'Thin buttermilk'
          ],
          kcal: 460
        },
        {
          name: 'Dinner', time: '7:00 PM',
          items: [
            'Steamed or grilled fish (80g) or clear chicken soup',
            '1 chapati',
            'Stir-fried vegetables (minimal oil)',
            'Large green salad with lime'
          ],
          kcal: 380
        }
      ],
      snacks: ['Mid-morning: 1 boiled egg + cucumber sticks', 'Evening: Grilled fish tikka (50g) or herbal tea + 1 fruit'],
      avoid: ['Fried chicken, fish fry', 'Red meat & pork', 'Refined carbs (white rice, maida)', 'Alcohol', 'Sugary drinks & packaged juices', 'Fast food'],
      tips: [
        'Prioritise grilled, steamed, baked — never fried',
        'Replace white rice with cauliflower rice or brown rice',
        'Walk 45–60 min briskly every day',
        'Never skip breakfast — it prevents overeating later'
      ]
    },

    vegan: {
      description: 'High-fibre low-calorie vegan plan focused on vegetables, legumes, and whole grains to support weight loss.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            'Green smoothie: spinach, ½ banana, chia seeds, oat milk (unsweetened)',
            'Whole-wheat toast (1 slice) with hummus',
            'Black coffee or green tea (no sugar)'
          ],
          kcal: 330
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Quinoa or brown rice (½ cup cooked)',
            'Lentil & spinach curry (low oil)',
            'Roasted vegetables (broccoli, zucchini, capsicum)',
            'Large raw salad with lemon-olive oil dressing (1 tsp oil)'
          ],
          kcal: 450
        },
        {
          name: 'Dinner', time: '7:00 PM',
          items: [
            'Vegetable & tofu soup (clear base)',
            '1 chapati or small bowl brown rice',
            'Steamed broccoli & cauliflower with garlic',
            'Cucumber & carrot salad'
          ],
          kcal: 370
        }
      ],
      snacks: ['Mid-morning: Carrot & celery with hummus (1 tbsp)', 'Evening: A small apple or pear + herbal tea'],
      avoid: ['Vegan junk food (vegan chips, vegan cookies)', 'Coconut milk & cream excess', 'Dried fruits & fruit juice', 'Refined pasta & white bread', 'Sugary vegan desserts'],
      tips: [
        'Fill half your plate with vegetables at every meal',
        'Cook with minimal oil — 1 tsp per meal maximum',
        'High-fibre foods (lentils, broccoli, oats) keep you fuller longer',
        'Replace snacking with warm herbal tea or lemon water'
      ]
    }
  },

  // ── OBESE (BMI ≥ 30) ─────────────────────────────────────────────────────
  // Goal: significant lifestyle change, strict calorie control, medical support advised
  obese: {
    label: 'Obese',
    color: '#f87171',
    range: '30.0 and above',
    advice: 'Your BMI indicates obesity. This significantly raises the risk of diabetes, heart disease, and joint problems. Consult a doctor or registered dietitian before making major changes. Start small — every positive step counts.',

    veg: {
      description: 'Strict low-calorie vegetarian plan focused on high-volume, low-calorie foods to reduce BMI safely.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            'Warm lemon water (1 glass, before food)',
            'Vegetable daliya (broken wheat porridge, no sugar, no ghee)',
            'Small bowl of papaya (high fibre, low calorie)',
            'Green tea (no sugar, no milk)'
          ],
          kcal: 290
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            '1 multigrain chapati (no butter or ghee)',
            'Steamed palak or lauki sabzi (oil-free or ¼ tsp oil)',
            'Moong dal soup (light, no cream)',
            'Large salad: cucumber, tomato, onion, coriander with lemon',
            'Thin plain buttermilk (no salt, no sugar)'
          ],
          kcal: 380
        },
        {
          name: 'Dinner', time: '6:30 PM',
          items: [
            'Clear vegetable soup (low sodium, no cream)',
            'Steamed mixed vegetables (broccoli, carrot, cabbage)',
            '1 small chapati only if very hungry',
            'Salad with lime & black pepper'
          ],
          kcal: 290
        }
      ],
      snacks: ['Mid-morning: Raw vegetables (cucumber, carrot, radish) + jeera water', 'Evening: Makhana (small handful) + green tea'],
      avoid: ['ALL fried foods without exception', 'Sugar, sweets, mithai', 'White rice, maida, refined carbs', 'Paneer, cheese, cream, ghee', 'Any packaged juice or soda', 'Eating after 7 PM'],
      tips: [
        'Consult a doctor or dietitian — obesity needs medical guidance',
        'Start with 20–30 min walking daily, increase gradually',
        'Replace one unhealthy meal per day with soup + salad',
        'Drink 3 L water daily — replace all sugary drinks with water'
      ]
    },

    nonveg: {
      description: 'Strict low-calorie non-veg plan using lean proteins and vegetables to kick-start weight loss safely.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            'Warm lemon water (1 glass before food)',
            '2 boiled egg whites only (no yolk — lower fat)',
            'Vegetable upma (1 small bowl, no oil)',
            'Green tea (no sugar)'
          ],
          kcal: 300
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Steamed chicken (60g, no skin) — boiled or grilled only',
            '1 multigrain chapati (no butter)',
            'Steamed vegetables (no oil)',
            'Large salad with lemon dressing',
            'Thin plain buttermilk'
          ],
          kcal: 400
        },
        {
          name: 'Dinner', time: '6:30 PM',
          items: [
            'Clear chicken or fish soup (low sodium)',
            'Steamed fish (60g, no frying)',
            'Green salad with lime & herbs',
            'Warm ginger-lemon water after meal'
          ],
          kcal: 300
        }
      ],
      snacks: ['Mid-morning: 1 boiled egg white + cucumber slices', 'Evening: Herbal tea + carrot sticks'],
      avoid: ['Any fried food — completely', 'Red meat & pork', 'Processed meats', 'Alcohol', 'Fast food & takeaway', 'Refined carbs', 'Sugary drinks'],
      tips: [
        'See a doctor — BMI over 30 carries serious health risks',
        'Start with low-impact exercise: walking, water aerobics',
        'Never skip meals — it leads to overeating later',
        'Replacing sugary drinks with water can cut 200–400 kcal daily'
      ]
    },

    vegan: {
      description: 'Strict low-calorie whole-food vegan plan with maximum volume and fibre to manage obesity safely.',
      meals: [
        {
          name: 'Breakfast', time: '7:00 AM',
          items: [
            'Warm lemon water (1 glass before food)',
            'Plain oats cooked in water with cinnamon (no sugar, no milk)',
            'Small bowl of mixed berries (antioxidants, low calorie)',
            'Black coffee or green tea (no sugar)'
          ],
          kcal: 280
        },
        {
          name: 'Lunch', time: '1:00 PM',
          items: [
            'Lentil & vegetable soup (filling, high protein, low calorie)',
            'Steamed greens: spinach, kale, or broccoli with lemon',
            'Small portion brown rice (¼ cup cooked)',
            'Large raw salad with apple cider vinegar dressing'
          ],
          kcal: 390
        },
        {
          name: 'Dinner', time: '6:30 PM',
          items: [
            'Clear vegetable broth (low sodium)',
            'Steamed tofu (50g) with broccoli & green beans',
            'Cucumber, tomato & onion salad',
            'Warm ginger-turmeric water after meal'
          ],
          kcal: 280
        }
      ],
      snacks: ['Mid-morning: Apple or guava + lemon water', 'Evening: A few pumpkin seeds + herbal tea'],
      avoid: ['Vegan processed foods, mock meats', 'Refined carbs, white bread', 'Dried fruits & dates (high sugar)', 'Sweetened soy/almond milk', 'Coconut cream & oils in excess', 'Vegan desserts'],
      tips: [
        'Seek medical guidance — a dietitian can personalise your plan',
        'Walk 20–30 min daily to begin — increase by 5 min each week',
        'Fill 70% of your plate with non-starchy vegetables',
        'Cook all meals at home — avoid restaurant or packaged food'
      ]
    }
  }
}

export const BMI_CATS = [
  { key: 'underweight', label: 'Underweight',   range: 'Below 18.5',  color: '#67e8f9' },
  { key: 'normal',      label: 'Normal Weight',  range: '18.5 – 24.9', color: '#34d399' },
  { key: 'overweight',  label: 'Overweight',     range: '25.0 – 29.9', color: '#f59e0b' },
  { key: 'obese',       label: 'Obese',          range: '30.0+',       color: '#f87171' },
]

export function getCat(bmi) {
  if (bmi < 18.5) return 'underweight'
  if (bmi < 25)   return 'normal'
  if (bmi < 30)   return 'overweight'
  return 'obese'
}

export function calcBMI(weightKg, heightCm) {
  const hm = heightCm / 100
  return +(weightKg / (hm * hm)).toFixed(1)
}

export function calcBMR(kg, cm, age, gender) {
  const base = 10 * kg + 6.25 * cm - 5 * age
  return Math.round(gender === 'female' ? base - 161 : base + 5)
}

export const ACTIVITY = {
  sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, extra: 1.9
}

export function idealRange(cm) {
  const hm = cm / 100
  return `${Math.round(18.5 * hm * hm)}–${Math.round(24.9 * hm * hm)} kg`
}