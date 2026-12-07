// economic-data.js — ข้อมูลของพืชแต่ละชนิด (ใช้กับ economic-detail.html)
// เพิ่ม/แก้ข้อมูลที่ไฟล์นี้ที่เดียว หน้ารายละเอียดจะอัปเดตเอง
// photo = ชื่อไฟล์รูปจริงในโฟลเดอร์ img/economic/   (ชื่อต้องตรงเป๊ะ รวมนามสกุล)
// รูป 8-bit ใส่ที่ img/economic/8bit/<ชื่อไฟล์รูปจริงไม่รวมนามสกุล>_8bit.png  เช่น photo "rubber.jpg" -> rubber_8bit.png
// ถ้ายังไม่มีไฟล์รูป หน้าเว็บจะโชว์ emoji แทนให้เอง
window.ECONOMICS = [
  {
    "id": "rubber",
    "photo": "rubber.jpg",
    "emoji": "🌳",
    "th": "ยางพารา",
    "en": "Para Rubber",
    "sci": "Hevea brasiliensis",
    "author": "(Willd. ex A.Juss.) Müll.Arg.",
    "family": "EUPHORBIACEAE",
    "tags": [
      {
        "cls": "tag-eco-green",
        "th": "ยางธรรมชาติ"
      },
      {
        "cls": "tag-eco-gold",
        "th": "ส่งออกอันดับโลก"
      }
    ],
    "part": {
      "th": "น้ำยางและเนื้อไม้",
      "en": "Latex & wood"
    },
    "products": {
      "th": "น้ำยางข้น ยางแผ่นรมควัน ยางแท่ง",
      "en": "Concentrated latex, smoked sheets, block rubber"
    },
    "region": {
      "th": "ภาคใต้เป็นหลัก รวมถึงภาคตะวันออกและภาคอีสาน",
      "en": "Mainly the South, also the East and Northeast"
    },
    "group": {
      "th": "พืชสกัดและอุตสาหกรรม",
      "en": "Extraction & industry"
    },
    "props": [
      {
        "th": "ได้น้ำยางสีขาวขุ่นจากการกรีดเปลือกต้น นำไปทำผลิตภัณฑ์ยางได้หลายอย่าง",
        "en": "White latex is tapped from the bark and made into many rubber products"
      },
      {
        "th": "ประเทศไทยเป็นผู้ผลิตยางธรรมชาติรายใหญ่ของโลก",
        "en": "Thailand is one of the world's largest natural rubber producers"
      },
      {
        "th": "ใช้ทำยางรถยนต์ ถุงมือแพทย์ ที่นอน และรองเท้า",
        "en": "Used for tires, medical gloves, mattresses and shoes"
      },
      {
        "th": "เมื่อต้นหมดอายุกรีด นำเนื้อไม้ไปทำเฟอร์นิเจอร์ได้",
        "en": "When a tree is too old to tap, its wood can become furniture"
      }
    ],
    "usage": [
      {
        "th": "ปลูกกล้ายางในพื้นที่ที่ฝนตกดี ราว 6–7 ปีจึงเริ่มกรีดยางได้",
        "en": "Plant seedlings where rain is plentiful; tapping starts after about 6–7 years"
      },
      {
        "th": "กรีดยางตอนเช้ามืด เพราะน้ำยางจะไหลดี",
        "en": "Tap in the early morning, when latex flows best"
      },
      {
        "th": "เก็บน้ำยางในถ้วย แล้วทำเป็นยางแผ่นหรือส่งโรงงานทำน้ำยางข้น",
        "en": "Collect latex in cups, then make rubber sheets or send it to factories"
      }
    ],
    "cautions": [
      {
        "th": "ราคายางขึ้นลงตามตลาดโลก เกษตรกรจึงนิยมปลูกพืชอื่นแซมหรือทำเกษตรผสมผสาน",
        "en": "Rubber prices follow the world market, so farmers often grow other crops too"
      },
      {
        "th": "ผู้ที่แพ้ยางธรรมชาติ (latex) อาจแพ้ถุงมือยางบางชนิด",
        "en": "People allergic to natural latex may react to some rubber gloves"
      },
      {
        "th": "ต้องกรีดยางอย่างถูกวิธี ไม่ลึกเกินไป ต้นจึงให้น้ำยางได้นาน",
        "en": "Tap carefully and not too deep so the tree keeps giving latex for many years"
      }
    ]
  },
  {
    "id": "oilpalm",
    "photo": "oilpalm.png",
    "emoji": "🌴",
    "th": "ปาล์มน้ำมัน",
    "en": "Oil Palm",
    "sci": "Elaeis guineensis",
    "author": "Jacq.",
    "family": "ARECACEAE",
    "tags": [
      {
        "cls": "tag-eco-warm",
        "th": "พืชน้ำมัน"
      },
      {
        "cls": "tag-eco-green",
        "th": "พลังงานชีวภาพ"
      }
    ],
    "part": {
      "th": "ทะลายผล (เนื้อปาล์มและเมล็ดใน)",
      "en": "Fruit bunches (pulp & kernel)"
    },
    "products": {
      "th": "น้ำมันปาล์ม น้ำมันเมล็ดในปาล์ม ไบโอดีเซล",
      "en": "Palm oil, palm kernel oil, biodiesel"
    },
    "region": {
      "th": "ภาคใต้เป็นหลัก เช่น กระบี่ สุราษฎร์ธานี ชุมพร",
      "en": "Mainly the South, e.g. Krabi, Surat Thani, Chumphon"
    },
    "group": {
      "th": "พืชสกัดและอุตสาหกรรม",
      "en": "Extraction & industry"
    },
    "props": [
      {
        "th": "ทะลายปาล์มให้น้ำมัน 2 ชนิด คือ น้ำมันจากเนื้อปาล์มและน้ำมันจากเมล็ดใน",
        "en": "A bunch gives two oils: one from the pulp and one from the kernel"
      },
      {
        "th": "ใช้ทำน้ำมันพืช อาหาร สบู่ เครื่องสำอาง และไบโอดีเซล",
        "en": "Used for cooking oil, food, soap, cosmetics and biodiesel"
      },
      {
        "th": "ให้น้ำมันต่อไร่สูงกว่าพืชน้ำมันอื่นหลายชนิด",
        "en": "Gives more oil per rai than many other oil crops"
      }
    ],
    "usage": [
      {
        "th": "ต้นปาล์มเริ่มให้ผลผลิตหลังปลูกประมาณ 3 ปี",
        "en": "Palms start to bear fruit about 3 years after planting"
      },
      {
        "th": "ตัดทะลายสุกแล้วส่งโรงงานให้เร็ว เพื่อให้ได้น้ำมันคุณภาพดี",
        "en": "Cut ripe bunches and send them to the mill quickly for good-quality oil"
      },
      {
        "th": "ทะลายเปล่าและกะลานำไปทำปุ๋ยหรือพลังงานชีวมวลได้",
        "en": "Empty bunches and shells can become fertilizer or biomass energy"
      }
    ],
    "cautions": [
      {
        "th": "ก้านใบมีหนามแหลม และทะลายผลหนักมาก ต้องระวังเวลาเก็บเกี่ยว",
        "en": "Leaf stalks have sharp thorns and bunches are very heavy; harvest with care"
      },
      {
        "th": "การขยายสวนปาล์มต้องไม่ทำลายป่า",
        "en": "New palm plantations should not destroy forests"
      },
      {
        "th": "ปาล์มต้องการน้ำมาก จึงควรมีการจัดการน้ำในหน้าแล้ง",
        "en": "Palms need a lot of water, so water must be managed in the dry season"
      }
    ]
  },
  {
    "id": "jasminerice",
    "photo": "jasminerice.jpg",
    "emoji": "🌾",
    "th": "ข้าวหอมมะลิไทย",
    "en": "Jasmine Rice",
    "sci": "Oryza sativa",
    "author": "L.",
    "family": "POACEAE",
    "tags": [
      {
        "cls": "tag-eco-green",
        "th": "ข้าวนาปี"
      },
      {
        "cls": "tag-eco-gold",
        "th": "สินค้า GI ไทย"
      }
    ],
    "part": {
      "th": "เมล็ดข้าว",
      "en": "Rice grains"
    },
    "products": {
      "th": "ข้าวสาร ข้าวกล้อง แป้งข้าวเจ้า",
      "en": "White rice, brown rice, rice flour"
    },
    "region": {
      "th": "ภาคอีสาน (เช่น ทุ่งกุลาร้องไห้) และภาคเหนือ",
      "en": "The Northeast (e.g. Thung Kula Ronghai) and the North"
    },
    "group": {
      "th": "พืชไร่และพืชแปรรูป",
      "en": "Field & processed crops"
    },
    "props": [
      {
        "th": "ข้าวสุกมีกลิ่นหอมเหมือนใบเตย เนื้อนุ่มเล็กน้อย",
        "en": "Cooked rice smells like pandan and has a soft texture"
      },
      {
        "th": "พันธุ์ที่รู้จักกันดีคือ ข้าวขาวดอกมะลิ 105",
        "en": "A well-known variety is Khao Dawk Mali 105"
      },
      {
        "th": "ไทยเป็นผู้ส่งออกข้าวรายใหญ่ของโลก",
        "en": "Thailand is one of the world's biggest rice exporters"
      },
      {
        "th": "ผลพลอยได้ เช่น รำข้าว แกลบ และฟางข้าว นำไปใช้ต่อได้",
        "en": "By-products such as rice bran, husk and straw are also useful"
      }
    ],
    "usage": [
      {
        "th": "เป็นข้าวนาปี ปลูกตามฤดูฝน เพราะออกรวงเมื่อกลางวันสั้นลง",
        "en": "A seasonal rice grown in the rainy season; it flowers when days get shorter"
      },
      {
        "th": "ปักดำหรือหว่านในนาที่มีน้ำขังตื้นๆ",
        "en": "Transplant or sow in paddies with shallow standing water"
      },
      {
        "th": "เก็บเกี่ยวช่วงปลายปี แล้วตากแห้งและสีเป็นข้าวสาร",
        "en": "Harvest near the end of the year, then dry and mill into rice"
      }
    ],
    "cautions": [
      {
        "th": "ข้าวนาปีพึ่งน้ำฝน จึงเสี่ยงภัยแล้งและน้ำท่วม",
        "en": "Rain-fed rice is at risk from drought and floods"
      },
      {
        "th": "เก็บเกี่ยวเร็วหรือช้าเกินไป จะทำให้เมล็ดข้าวหักมาก",
        "en": "Harvesting too early or too late makes many grains break"
      },
      {
        "th": "เก็บข้าวสารในที่แห้ง เพื่อกันความชื้นและมอด",
        "en": "Store rice somewhere dry to keep out moisture and weevils"
      }
    ]
  },
  {
    "id": "sugarcane",
    "photo": "sugarcane.jpg",
    "emoji": "🎋",
    "th": "อ้อยโรงงาน",
    "en": "Sugarcane",
    "sci": "Saccharum officinarum",
    "author": "L.",
    "family": "POACEAE",
    "tags": [
      {
        "cls": "tag-eco-gold",
        "th": "อุตสาหกรรมน้ำตาล"
      },
      {
        "cls": "tag-eco-green",
        "th": "พลังงานสะอาด"
      }
    ],
    "part": {
      "th": "ลำต้น (น้ำอ้อย)",
      "en": "Stalks (cane juice)"
    },
    "products": {
      "th": "น้ำตาลทราย กากน้ำตาล เอทานอล ไฟฟ้าชีวมวล",
      "en": "Sugar, molasses, ethanol, biomass electricity"
    },
    "region": {
      "th": "ภาคกลาง ภาคตะวันตก ภาคอีสาน และภาคเหนือตอนล่าง",
      "en": "Central, West, Northeast and lower North"
    },
    "group": {
      "th": "พืชไร่และพืชแปรรูป",
      "en": "Field & processed crops"
    },
    "props": [
      {
        "th": "ลำต้นเก็บน้ำตาลซูโครสไว้มาก นำมาหีบเป็นน้ำอ้อยและน้ำตาลทราย",
        "en": "Stalks store lots of sucrose and are pressed into juice and sugar"
      },
      {
        "th": "กากน้ำตาลนำไปผลิตเอทานอลได้",
        "en": "Molasses can be turned into ethanol"
      },
      {
        "th": "กากอ้อย (ชานอ้อย) ใช้เผาผลิตไฟฟ้าและทำบรรจุภัณฑ์ย่อยสลายได้",
        "en": "Bagasse is burned to make electricity or made into biodegradable packaging"
      },
      {
        "th": "ไทยเป็นผู้ส่งออกน้ำตาลรายใหญ่ของโลก",
        "en": "Thailand is one of the world's major sugar exporters"
      }
    ],
    "usage": [
      {
        "th": "ปลูกด้วยท่อนพันธุ์ในช่วงฤดูฝน",
        "en": "Plant stalk cuttings in the rainy season"
      },
      {
        "th": "ตัดอ้อยส่งโรงงานในช่วงฤดูหีบอ้อย คือปลายปีถึงต้นปี",
        "en": "Cut cane and send it to the mill during the milling season, from late to early year"
      },
      {
        "th": "ตออ้อยที่เหลือไว้ แตกหน่อให้เก็บเกี่ยวต่อได้อีกหลายรอบ",
        "en": "Leftover stumps regrow, giving several more harvests"
      }
    ],
    "cautions": [
      {
        "th": "การเผาไร่อ้อยทำให้เกิดฝุ่น PM2.5 จึงส่งเสริมให้ตัดอ้อยสด",
        "en": "Burning cane fields creates PM2.5 dust, so cutting fresh cane is encouraged"
      },
      {
        "th": "ควรส่งอ้อยเข้าโรงงานเร็ว เพราะทิ้งไว้นานน้ำตาลจะลดลง",
        "en": "Send cane to the mill quickly; sugar content drops if it is left too long"
      },
      {
        "th": "น้ำอ้อยหวานมาก ผู้ที่เป็นเบาหวานควรระวัง",
        "en": "Cane juice is very sweet; people with diabetes should be careful"
      }
    ]
  },
  {
    "id": "cassava",
    "photo": "cassava.png",
    "emoji": "🍠",
    "th": "มันสำปะหลัง",
    "en": "Cassava",
    "sci": "Manihot esculenta",
    "author": "Crantz",
    "family": "EUPHORBIACEAE",
    "tags": [
      {
        "cls": "tag-eco-warm",
        "th": "พืชหัว"
      },
      {
        "cls": "tag-eco-gold",
        "th": "แป้งอุตสาหกรรม"
      }
    ],
    "part": {
      "th": "หัว (รากสะสมอาหาร)",
      "en": "Tubers (storage roots)"
    },
    "products": {
      "th": "มันเส้น มันอัดเม็ด แป้งมันสำปะหลัง เอทานอล",
      "en": "Dried chips, pellets, tapioca starch, ethanol"
    },
    "region": {
      "th": "ภาคอีสาน ภาคตะวันออก และภาคกลางบางส่วน",
      "en": "The Northeast, East and parts of the Central region"
    },
    "group": {
      "th": "พืชไร่และพืชแปรรูป",
      "en": "Field & processed crops"
    },
    "props": [
      {
        "th": "หัวมันอุดมด้วยแป้ง นำไปแปรรูปได้หลายอย่าง",
        "en": "The tubers are rich in starch and can be processed in many ways"
      },
      {
        "th": "ทำเป็นแป้งมันสำปะหลัง ไข่มุก (สาคู) และสารให้ความหวาน",
        "en": "Made into tapioca starch, tapioca pearls and sweeteners"
      },
      {
        "th": "มันเส้นและมันอัดเม็ดใช้เป็นอาหารสัตว์ และใช้ผลิตเอทานอล",
        "en": "Dried chips and pellets feed animals and are used to make ethanol"
      }
    ],
    "usage": [
      {
        "th": "ปลูกด้วยท่อนพันธุ์ ชอบดินร่วนปนทราย และทนแล้งได้ดี",
        "en": "Plant stem cuttings; it likes sandy loam and tolerates drought well"
      },
      {
        "th": "เก็บเกี่ยวหัวเมื่ออายุประมาณ 8–12 เดือน",
        "en": "Harvest the tubers at about 8–12 months"
      },
      {
        "th": "หลังขุดต้องแปรรูปให้เร็ว เพราะหัวเน่าเสียง่าย",
        "en": "Process quickly after digging, because the tubers spoil fast"
      }
    ],
    "cautions": [
      {
        "th": "มันสำปะหลังที่ปลูกเพื่อโรงงานมีสารไซยาไนด์ตามธรรมชาติ ห้ามกินดิบ",
        "en": "Industrial cassava contains natural cyanide; never eat it raw"
      },
      {
        "th": "โรคใบด่างมันสำปะหลังระบาดได้ ควรใช้ท่อนพันธุ์สะอาดปลอดโรค",
        "en": "Cassava mosaic disease can spread; use clean, disease-free cuttings"
      },
      {
        "th": "ปลูกซ้ำที่เดิมนานๆ ดินจะเสื่อม ควรบำรุงดิน",
        "en": "Growing it in the same place for years wears out the soil; improve the soil"
      }
    ]
  },
  {
    "id": "fieldcorn",
    "photo": "fieldcorn.jpg",
    "emoji": "🌽",
    "th": "ข้าวโพดเลี้ยงสัตว์",
    "en": "Field Corn",
    "sci": "Zea mays",
    "author": "L.",
    "family": "POACEAE",
    "tags": [
      {
        "cls": "tag-eco-gold",
        "th": "วัตถุดิบอาหารสัตว์"
      },
      {
        "cls": "tag-eco-green",
        "th": "เกษตรอุตสาหกรรม"
      }
    ],
    "part": {
      "th": "เมล็ดข้าวโพด",
      "en": "Corn kernels"
    },
    "products": {
      "th": "อาหารสัตว์ แป้งข้าวโพด น้ำมันข้าวโพด",
      "en": "Animal feed, corn starch, corn oil"
    },
    "region": {
      "th": "ภาคเหนือตอนล่าง เช่น เพชรบูรณ์ นครสวรรค์ และบางจังหวัดภาคเหนือ",
      "en": "Lower North such as Phetchabun and Nakhon Sawan, and parts of the North"
    },
    "group": {
      "th": "พืชไร่และพืชแปรรูป",
      "en": "Field & processed crops"
    },
    "props": [
      {
        "th": "เมล็ดแข็ง ให้พลังงานสูง เป็นวัตถุดิบหลักของอาหารไก่และหมู",
        "en": "Hard, high-energy kernels are the main ingredient in chicken and pig feed"
      },
      {
        "th": "นำไปผลิตแป้ง น้ำเชื่อมข้าวโพด และน้ำมันข้าวโพดได้",
        "en": "Also made into starch, corn syrup and corn oil"
      },
      {
        "th": "ต้นและซังข้าวโพดใช้เลี้ยงสัตว์หรือทำพลังงานชีวมวล",
        "en": "Stalks and cobs can feed animals or make biomass energy"
      }
    ],
    "usage": [
      {
        "th": "ปลูกต้นฤดูฝน เก็บเกี่ยวเมื่ออายุประมาณ 100–120 วัน",
        "en": "Plant at the start of the rainy season; harvest after about 100–120 days"
      },
      {
        "th": "กะเทาะเมล็ดจากฝักแห้ง แล้วตากให้ความชื้นต่ำก่อนเก็บ",
        "en": "Shell the dry cobs and dry the kernels well before storing"
      },
      {
        "th": "เก็บเมล็ดในที่แห้งและโปร่ง",
        "en": "Store kernels in a dry, airy place"
      }
    ],
    "cautions": [
      {
        "th": "เมล็ดที่ชื้นขึ้นราได้ และอาจมีสารพิษอะฟลาทอกซินที่เป็นอันตราย",
        "en": "Damp kernels can grow mold and harmful aflatoxin"
      },
      {
        "th": "การเผาซังข้าวโพดทำให้เกิดฝุ่นควัน PM2.5",
        "en": "Burning corn residue creates PM2.5 smoke"
      },
      {
        "th": "ข้าวโพดเลี้ยงสัตว์ต่างจากข้าวโพดหวานที่เรากินกัน",
        "en": "Field corn is different from the sweet corn we eat"
      }
    ]
  },
  {
    "id": "robusta",
    "photo": "robusta.jpg",
    "emoji": "☕",
    "th": "กาแฟโรบัสต้า",
    "en": "Robusta Coffee",
    "sci": "Coffea canephora",
    "author": "Pierre ex A.Froehner",
    "family": "RUBIACEAE",
    "tags": [
      {
        "cls": "tag-eco-warm",
        "th": "เครื่องดื่ม"
      },
      {
        "cls": "tag-eco-green",
        "th": "เศรษฐกิจภาคใต้"
      }
    ],
    "part": {
      "th": "เมล็ดกาแฟ (ในผลเชอร์รี)",
      "en": "Coffee beans (inside cherries)"
    },
    "products": {
      "th": "เมล็ดกาแฟ กาแฟสำเร็จรูป สารสกัดคาเฟอีน",
      "en": "Coffee beans, instant coffee, caffeine extract"
    },
    "region": {
      "th": "ภาคใต้ เช่น ชุมพร ระนอง สุราษฎร์ธานี",
      "en": "The South, e.g. Chumphon, Ranong, Surat Thani"
    },
    "group": {
      "th": "เกษตรผสมผสานสร้างอาชีพ",
      "en": "Integrated farming"
    },
    "props": [
      {
        "th": "ปลูกได้ดีในที่ต่ำที่ร้อนชื้น จึงปลูกมากในภาคใต้",
        "en": "Grows well in hot, humid lowlands, so it is common in the South"
      },
      {
        "th": "เมล็ดมีคาเฟอีนมากกว่ากาแฟอาราบิก้า รสเข้มและขม",
        "en": "Beans have more caffeine than Arabica and taste strong and bitter"
      },
      {
        "th": "ปลูกแซมในสวนผสมผสาน เช่น ใต้ต้นมะพร้าวหรือปาล์ม",
        "en": "Often grown between other crops, such as under coconut or oil palms"
      }
    ],
    "usage": [
      {
        "th": "ทยอยเก็บเฉพาะผลสุกสีแดง",
        "en": "Pick only the ripe red cherries, a few at a time"
      },
      {
        "th": "แปรรูปโดยตากแห้งหรือล้างด้วยน้ำ แล้วกะเทาะเปลือก",
        "en": "Process by drying or washing, then remove the husk"
      },
      {
        "th": "นำเมล็ดไปคั่วและบดเป็นผงกาแฟ",
        "en": "Roast the beans and grind them into coffee powder"
      }
    ],
    "cautions": [
      {
        "th": "กาแฟมีคาเฟอีน เด็กไม่ควรดื่มกาแฟหรือเครื่องดื่มคาเฟอีนสูง",
        "en": "Coffee contains caffeine; children should not drink coffee or high-caffeine drinks"
      },
      {
        "th": "ถ้าเก็บผลดิบปนมา รสกาแฟจะเสีย",
        "en": "Picking unripe cherries spoils the flavor"
      },
      {
        "th": "ราคากาแฟขึ้นลงตามตลาดโลก",
        "en": "Coffee prices follow the world market"
      }
    ]
  },
  {
    "id": "cocoa",
    "photo": "cocoa.jpg",
    "emoji": "🍫",
    "th": "โกโก้ไทย",
    "en": "Thai Cacao",
    "sci": "Theobroma cacao",
    "author": "L.",
    "family": "MALVACEAE",
    "tags": [
      {
        "cls": "tag-eco-gold",
        "th": "พืชดาวรุ่ง"
      },
      {
        "cls": "tag-eco-warm",
        "th": "Craft Chocolate"
      }
    ],
    "part": {
      "th": "เมล็ดในฝัก",
      "en": "Beans inside the pod"
    },
    "products": {
      "th": "เมล็ดโกโก้หมัก ผงโกโก้ เนยโกโก้ ช็อกโกแลต",
      "en": "Fermented beans, cocoa powder, cocoa butter, chocolate"
    },
    "region": {
      "th": "ภาคใต้ และสวนผสมผสานในบางพื้นที่",
      "en": "The South and mixed orchards in some areas"
    },
    "group": {
      "th": "เกษตรผสมผสานสร้างอาชีพ",
      "en": "Integrated farming"
    },
    "props": [
      {
        "th": "ฝักสีเหลืองหรือส้ม ข้างในมีเมล็ดห่อด้วยเนื้อสีขาวหวานอมเปรี้ยว",
        "en": "Yellow or orange pods hold beans wrapped in sweet-sour white pulp"
      },
      {
        "th": "เมล็ดต้องผ่านการหมักและตากแห้ง จึงเกิดรสชาติช็อกโกแลต",
        "en": "Beans must be fermented and dried to develop chocolate flavor"
      },
      {
        "th": "ไทยมีช็อกโกแลตคราฟต์แบบ Bean-to-Bar ทำจากโกโก้ในประเทศ",
        "en": "Thailand makes bean-to-bar craft chocolate from local cacao"
      }
    ],
    "usage": [
      {
        "th": "ปลูกใต้ร่มเงาไม้ใหญ่ ชอบอากาศร้อนชื้น",
        "en": "Grow under the shade of taller trees; it likes hot, humid air"
      },
      {
        "th": "เก็บฝักสุก ผ่าเอาเมล็ดออก แล้วหมักประมาณ 5–7 วัน",
        "en": "Pick ripe pods, split them, and ferment the beans for about 5–7 days"
      },
      {
        "th": "ตากแห้ง คั่ว บด แล้วแยกเป็นผงโกโก้และเนยโกโก้",
        "en": "Dry, roast and grind, then separate into cocoa powder and cocoa butter"
      }
    ],
    "cautions": [
      {
        "th": "ต้นโกโก้ไม่ชอบลมแรงและความแห้งแล้ง",
        "en": "Cacao trees dislike strong wind and dry spells"
      },
      {
        "th": "ช็อกโกแลตเป็นพิษกับสุนัข ห้ามให้สุนัขกิน",
        "en": "Chocolate is toxic to dogs; never feed it to them"
      },
      {
        "th": "โรคฝักเน่าทำให้ผลผลิตเสียหาย ควรเก็บฝักเสียทิ้ง",
        "en": "Pod rot damages the crop; remove infected pods"
      }
    ]
  },
  {
    "id": "coconut",
    "photo": "coconut.jpg",
    "emoji": "🥥",
    "th": "มะพร้าวน้ำหอม",
    "en": "Aromatic Coconut",
    "sci": "Cocos nucifera",
    "author": "L.",
    "family": "ARECACEAE",
    "tags": [
      {
        "cls": "tag-eco-green",
        "th": "สินค้า GI"
      },
      {
        "cls": "tag-eco-gold",
        "th": "เอกลักษณ์ไทย"
      }
    ],
    "part": {
      "th": "น้ำและเนื้อมะพร้าวอ่อน",
      "en": "Water & young coconut meat"
    },
    "products": {
      "th": "น้ำมะพร้าวสด วุ้นมะพร้าว มะพร้าวอ่อนปอกเปลือกส่งออก",
      "en": "Fresh coconut water, coconut jelly, trimmed young coconuts for export"
    },
    "region": {
      "th": "ภาคกลาง เช่น ราชบุรี สมุทรสาคร สมุทรสงคราม",
      "en": "The Central region, e.g. Ratchaburi, Samut Sakhon, Samut Songkhram"
    },
    "group": {
      "th": "เกษตรผสมผสานสร้างอาชีพ",
      "en": "Integrated farming"
    },
    "props": [
      {
        "th": "น้ำมะพร้าวอ่อนหอมหวาน มีเกลือแร่โพแทสเซียม",
        "en": "Young coconut water is sweet, fragrant and contains potassium"
      },
      {
        "th": "เนื้ออ่อนกินได้ และนำไปทำวุ้นมะพร้าวหรือขนม",
        "en": "The soft meat is edible and used for coconut jelly and desserts"
      },
      {
        "th": "ส่งออกเป็นมะพร้าวอ่อนปอกเปลือก ตลาดโลกนิยมสูง",
        "en": "Exported as trimmed young coconuts, very popular worldwide"
      },
      {
        "th": "กะลาและกาบนำไปทำถ่านหรือวัสดุต่างๆ ได้",
        "en": "Shells and husks can become charcoal or other materials"
      }
    ],
    "usage": [
      {
        "th": "ปลูกในร่องสวน มีน้ำหล่อเลี้ยงรอบแปลง",
        "en": "Grow on raised beds with water channels around them"
      },
      {
        "th": "ต้นให้ผลหลังปลูกประมาณ 3–4 ปี",
        "en": "Trees bear fruit about 3–4 years after planting"
      },
      {
        "th": "เก็บผลอ่อนอายุราว 6–7 เดือน เพื่อให้ได้น้ำหวานหอม",
        "en": "Harvest young fruit at about 6–7 months for sweet, fragrant water"
      }
    ],
    "cautions": [
      {
        "th": "ต้นสูง ผลหล่นลงมาอาจอันตราย ห้ามเล่นใต้ต้นมะพร้าว",
        "en": "Tall trees drop fruit; do not play beneath coconut palms"
      },
      {
        "th": "แมลงศัตรู เช่น ด้วงแรดและด้วงงวง ต้องหมั่นตรวจสวน",
        "en": "Pests like rhinoceros beetles and weevils need regular checking"
      },
      {
        "th": "ผู้ที่ต้องควบคุมโพแทสเซียม เช่น ผู้ป่วยโรคไต ควรจำกัดปริมาณ",
        "en": "People who must limit potassium, such as those with kidney disease, should limit intake"
      }
    ]
  },
  {
    "id": "dendrocalamusasper",
    "photo": "dendrocalamusasper.jpg",
    "emoji": "🎍",
    "th": "ไผ่ตง",
    "en": "Sweet Bamboo",
    "sci": "Dendrocalamus asper",
    "author": "(Schult.f.) Backer ex K.Heyne",
    "family": "POACEAE",
    "tags": [
      {
        "cls": "tag-eco-green",
        "th": "ไม้โตเร็ว"
      },
      {
        "cls": "tag-eco-warm",
        "th": "งานก่อสร้างและอาหาร"
      }
    ],
    "part": {
      "th": "หน่อไม้และลำต้น",
      "en": "Shoots & culms"
    },
    "products": {
      "th": "หน่อไม้ ถ่านไผ่ เฟอร์นิเจอร์ เครื่องจักสาน",
      "en": "Bamboo shoots, bamboo charcoal, furniture, woven crafts"
    },
    "region": {
      "th": "ปลูกได้หลายภาค ที่ดินร่วนและมีน้ำพอเพียง",
      "en": "Grown in many regions with loamy soil and enough water"
    },
    "group": {
      "th": "พืชเส้นใยและงานจักสาน",
      "en": "Fiber & crafts"
    },
    "props": [
      {
        "th": "ไผ่ขนาดใหญ่ ให้หน่อโต เนื้อหวานกรอบ",
        "en": "A large bamboo with big, sweet, crisp shoots"
      },
      {
        "th": "เป็นไม้โตเร็ว ลำนำไปทำก่อสร้างเบา เฟอร์นิเจอร์ และถ่านไผ่",
        "en": "Fast-growing; culms are used for light building, furniture and charcoal"
      },
      {
        "th": "หน่อสดนำไปทำอาหารหรือแปรรูปบรรจุกระป๋องได้",
        "en": "Fresh shoots are cooked or canned"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการแยกเหง้าหรือปักชำลำ",
        "en": "Propagate by dividing rhizomes or cutting culms"
      },
      {
        "th": "หน่อไม้ออกมากในฤดูฝน ตัดหน่อเมื่อเพิ่งโผล่พ้นดิน",
        "en": "Shoots appear mostly in the rainy season; cut them just after they emerge"
      },
      {
        "th": "ตัดลำแก่ออกบ้าง เพื่อให้กอโปร่งและแตกหน่อใหม่",
        "en": "Thin out old culms so the clump stays open and sends up new shoots"
      }
    ],
    "cautions": [
      {
        "th": "หน่อไม้ดิบมีสารไซยาไนด์ตามธรรมชาติ ต้องต้มให้สุกก่อนกิน",
        "en": "Raw bamboo shoots contain natural cyanide; boil them well before eating"
      },
      {
        "th": "กอไผ่แผ่กว้างขึ้นทุกปี ควรเว้นระยะจากบ้านและรั้ว",
        "en": "Clumps spread wider every year; keep them away from houses and fences"
      },
      {
        "th": "ลำไผ่ตัดแล้วมีคม ระวังเวลาตัดแต่ง",
        "en": "Cut culms have sharp edges; be careful when trimming"
      }
    ]
  },
  {
    "id": "sisal",
    "photo": "sisal.jpg",
    "emoji": "🪢",
    "th": "ป่านศรนารายณ์",
    "en": "Sisal",
    "sci": "Agave sisalana",
    "author": "Perrine",
    "family": "ASPARAGACEAE",
    "tags": [
      {
        "cls": "tag-eco-warm",
        "th": "เส้นใยธรรมชาติ"
      },
      {
        "cls": "tag-eco-gold",
        "th": "งานจักสาน"
      }
    ],
    "part": {
      "th": "ใบ (เส้นใย)",
      "en": "Leaves (fibers)"
    },
    "products": {
      "th": "เชือก พรม กระเป๋า หมวก งานหัตถกรรม",
      "en": "Rope, rugs, bags, hats, handicrafts"
    },
    "region": {
      "th": "พื้นที่แห้งแล้งในหลายภาค",
      "en": "Dry areas in several regions"
    },
    "group": {
      "th": "พืชเส้นใยและงานจักสาน",
      "en": "Fiber & crafts"
    },
    "props": [
      {
        "th": "ใบแข็งรูปดาบ มีเส้นใยยาวเหนียวและทนแรงดึง",
        "en": "Stiff, sword-shaped leaves hold long, strong fibers"
      },
      {
        "th": "นำไปทำเชือก พรม กระเป๋า และหมวก",
        "en": "Made into rope, rugs, bags and hats"
      },
      {
        "th": "งานหัตถกรรมจากเส้นใยช่วยสร้างรายได้ให้ชุมชน",
        "en": "Fiber handicrafts bring income to communities"
      }
    ],
    "usage": [
      {
        "th": "ปลูกในดินระบายน้ำดี ทนแล้งได้ดี",
        "en": "Grow in well-drained soil; it tolerates drought well"
      },
      {
        "th": "ตัดใบแก่เมื่อต้นอายุหลายปี",
        "en": "Cut mature leaves after the plant is a few years old"
      },
      {
        "th": "ขูดเนื้อใบออกให้เหลือเส้นใย ล้างและตากแห้ง แล้วนำไปตีเกลียวหรือทอ",
        "en": "Scrape away the leaf flesh, wash and dry the fibers, then twist or weave them"
      }
    ],
    "cautions": [
      {
        "th": "ปลายใบแหลมคมมาก ระวังตำมือและตา",
        "en": "Leaf tips are very sharp; protect hands and eyes"
      },
      {
        "th": "น้ำคั้นจากใบอาจทำให้ผิวบางคนระคายเคือง ควรสวมถุงมือ",
        "en": "Leaf sap can irritate some people's skin; wear gloves"
      },
      {
        "th": "เส้นใยต้องตากให้แห้งสนิท ไม่เช่นนั้นจะขึ้นรา",
        "en": "Fibers must dry completely or they will mold"
      }
    ]
  },
  {
    "id": "pineapple",
    "photo": "pineapple.jpg",
    "emoji": "🍍",
    "th": "สับปะรดโรงงาน",
    "en": "Pineapple",
    "sci": "Ananas comosus",
    "author": "(L.) Merr.",
    "family": "BROMELIACEAE",
    "tags": [
      {
        "cls": "tag-eco-gold",
        "th": "ผลไม้แปรรูป"
      },
      {
        "cls": "tag-eco-green",
        "th": "สับปะรดกระป๋อง"
      }
    ],
    "part": {
      "th": "ผลและใบ",
      "en": "Fruit & leaves"
    },
    "products": {
      "th": "สับปะรดกระป๋อง น้ำสับปะรดเข้มข้น เส้นใยใบสับปะรด",
      "en": "Canned pineapple, concentrated juice, pineapple leaf fiber"
    },
    "region": {
      "th": "เช่น ประจวบคีรีขันธ์ ราชบุรี ระยอง ชลบุรี",
      "en": "E.g. Prachuap Khiri Khan, Ratchaburi, Rayong, Chonburi"
    },
    "group": {
      "th": "พืชไร่และพืชแปรรูป",
      "en": "Field & processed crops"
    },
    "props": [
      {
        "th": "ผลรสหวานอมเปรี้ยว นำไปแปรรูปเป็นสับปะรดกระป๋องและน้ำสับปะรด",
        "en": "Sweet-sour fruit canned or made into juice"
      },
      {
        "th": "ไทยเป็นผู้ส่งออกสับปะรดแปรรูปรายใหญ่ของโลก",
        "en": "Thailand is one of the world's top exporters of processed pineapple"
      },
      {
        "th": "มีเอนไซม์โบรมีเลน ช่วยย่อยโปรตีน",
        "en": "Contains the enzyme bromelain, which helps digest protein"
      },
      {
        "th": "ใบให้เส้นใยเหนียวนุ่ม นำไปทอเป็นสิ่งทอได้",
        "en": "Leaves give strong, soft fibers that can be woven into textiles"
      }
    ],
    "usage": [
      {
        "th": "ปลูกด้วยหน่อหรือจุก ใช้เวลาประมาณ 14–18 เดือนจึงให้ผล",
        "en": "Plant suckers or crowns; fruit comes after about 14–18 months"
      },
      {
        "th": "เก็บผลที่สุกพอดีส่งโรงงาน ปอกเปลือก ควักไส้ หั่น แล้วบรรจุกระป๋อง",
        "en": "Send ripe fruit to the factory to be peeled, cored, sliced and canned"
      },
      {
        "th": "ใบนำไปแยกเส้นใย ทำเป็นเส้นด้ายและผ้า",
        "en": "Leaves are stripped into fibers for thread and cloth"
      }
    ],
    "cautions": [
      {
        "th": "กินสับปะรดสดมากๆ อาจระคายปากและลิ้นจากเอนไซม์และผลึกในผล",
        "en": "Eating lots of fresh pineapple may irritate the mouth and tongue"
      },
      {
        "th": "ใบมีหนามที่ขอบ ระวังเวลาเก็บเกี่ยว",
        "en": "Leaf edges have spines; be careful when harvesting"
      },
      {
        "th": "ควรเลือกพื้นที่ปลูกให้เหมาะ เพื่อลดการใช้สารเคมี",
        "en": "Choose suitable planting areas to reduce chemical use"
      }
    ]
  }
];
