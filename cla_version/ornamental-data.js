// ornamental-data.js — ข้อมูลของพืชแต่ละชนิด (ใช้กับ ornamental-detail.html)
// เพิ่ม/แก้ข้อมูลที่ไฟล์นี้ที่เดียว หน้ารายละเอียดจะอัปเดตเอง
// photo = ชื่อไฟล์รูปจริงในโฟลเดอร์ img/ornamental/   (ชื่อต้องตรงเป๊ะ รวมนามสกุล)
// รูป 8-bit ใส่ที่ img/ornamental/8bit/<ชื่อไฟล์รูปจริงไม่รวมนามสกุล>_8bit.png  เช่น photo "marigold.jpg" -> marigold_8bit.png
// ถ้ายังไม่มีไฟล์รูป หน้าเว็บจะโชว์ emoji แทนให้เอง
window.ORNAMENTALS = [
  {
    "id": "dendrobium",
    "photo": "dendrobium.jpg",
    "emoji": "🌺",
    "th": "กล้วยไม้",
    "en": "Orchid",
    "sci": "Dendrobium spp.",
    "author": "",
    "family": "ORCHIDACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ดอกสีสันสดใส"
      },
      {
        "cls": "tag-orn-green",
        "th": "ส่งออกชื่อดัง"
      }
    ],
    "group": {
      "th": "ไม้ดอกไทย",
      "en": "Thai flowering plant"
    },
    "highlight": {
      "th": "ดอกสีสันหลากหลาย ออกเป็นช่อ",
      "en": "Colorful flowers in sprays"
    },
    "light": {
      "th": "แดดรำไรถึงแดดอ่อน",
      "en": "Bright shade to gentle sun"
    },
    "water": {
      "th": "รดให้ชุ่มทุก 1–2 วัน ไม่ให้แฉะ",
      "en": "Water well every 1–2 days; never soggy"
    },
    "props": [
      {
        "th": "ดอกมีสีสันและรูปทรงหลากหลาย ออกเป็นช่อและบานอยู่ได้นาน",
        "en": "Flowers come in many colors and shapes, in long-lasting sprays"
      },
      {
        "th": "ไทยเป็นผู้ส่งออกกล้วยไม้ตัดดอกรายใหญ่ของโลก",
        "en": "Thailand is one of the world's big exporters of cut orchids"
      },
      {
        "th": "เป็นพืชอิงอาศัย รากเกาะเปลือกไม้หรือก้อนหิน ไม่ได้ดูดอาหารจากต้นไม้ที่เกาะ",
        "en": "An epiphyte: roots cling to bark or rock without taking food from the host tree"
      }
    ],
    "usage": [
      {
        "th": "ปลูกในกระเช้าไม้หรือกระถางโปร่ง ใส่กาบมะพร้าวหรือถ่านเป็นวัสดุปลูก",
        "en": "Plant in a slatted basket or open pot with coconut husk or charcoal"
      },
      {
        "th": "วางในที่แสงรำไรและลมโปร่ง",
        "en": "Keep in bright shade with good airflow"
      },
      {
        "th": "รดน้ำตอนเช้าให้ชุ่มแต่ไม่แฉะ และให้ปุ๋ยสูตรกล้วยไม้เจือจางสม่ำเสมอ",
        "en": "Water in the morning without making it soggy; feed regularly with diluted orchid fertilizer"
      }
    ],
    "cautions": [
      {
        "th": "น้ำขังที่โคนต้นทำให้รากเน่า",
        "en": "Standing water at the base makes roots rot"
      },
      {
        "th": "แดดจัดตอนบ่ายทำให้ใบไหม้",
        "en": "Strong afternoon sun scorches the leaves"
      },
      {
        "th": "ระวังหอยทากและเพลี้ยแป้งที่ชอบกัดกินดอกและยอดอ่อน",
        "en": "Watch for snails and mealybugs that eat flowers and young shoots"
      }
    ]
  },
  {
    "id": "marigold",
    "photo": "marigold.jpg",
    "emoji": "🌼",
    "th": "ดาวเรือง",
    "en": "Marigold",
    "sci": "Tagetes erecta",
    "author": "L.",
    "family": "ASTERACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "บูชาพระ"
      },
      {
        "cls": "tag-orn-green",
        "th": "ปลูกง่าย"
      }
    ],
    "group": {
      "th": "ไม้ดอกไทย",
      "en": "Thai flowering plant"
    },
    "highlight": {
      "th": "ดอกซ้อนสีเหลืองส้ม",
      "en": "Double flowers in yellow-orange"
    },
    "light": {
      "th": "แดดเต็มวัน",
      "en": "Full sun"
    },
    "water": {
      "th": "รดสม่ำเสมอ ไม่ให้ดินแฉะ",
      "en": "Water regularly; keep soil from getting soggy"
    },
    "props": [
      {
        "th": "ดอกซ้อนสีเหลืองถึงส้ม ใช้บูชาพระ ร้อยมาลัย และประดับงานบุญ",
        "en": "Double yellow to orange blooms for offerings, garlands and festivals"
      },
      {
        "th": "ปลูกง่าย โตเร็ว ออกดอกประมาณ 2 เดือนหลังเพาะเมล็ด",
        "en": "Easy and fast: blooms about 2 months after sowing"
      },
      {
        "th": "ปลูกคู่แปลงผักช่วยลดแมลงบางชนิดในสวนได้",
        "en": "Planted beside vegetables, it can help reduce some garden pests"
      },
      {
        "th": "กลีบดอกให้สีเหลือง ใช้ผสมอาหารสัตว์ เช่น อาหารไก่",
        "en": "The petals give a yellow pigment used in animal feed such as chicken feed"
      }
    ],
    "usage": [
      {
        "th": "หว่านเมล็ดหรือเพาะกล้า แล้วย้ายปลูกกลางแจ้ง",
        "en": "Sow seeds or raise seedlings, then move them outdoors"
      },
      {
        "th": "วางในที่แดดเต็มวัน",
        "en": "Give it full sun"
      },
      {
        "th": "รดน้ำที่โคนต้น ไม่ให้โดนดอก และเด็ดดอกที่โรยทิ้งเพื่อให้ออกดอกใหม่",
        "en": "Water at the base, not on the flowers, and pinch off old blooms to get new ones"
      }
    ],
    "cautions": [
      {
        "th": "ดินแฉะเกินไปทำให้โคนต้นเน่า",
        "en": "Overly wet soil makes the stem base rot"
      },
      {
        "th": "ผู้ที่แพ้พืชตระกูลเดซี่ (เช่น ทานตะวัน) อาจระคายเคืองผิว",
        "en": "People allergic to daisy-family plants (like sunflowers) may get skin irritation"
      },
      {
        "th": "ไม่ควรกินดอกไม้ที่ไม่ได้ปลูกเพื่อบริโภค เพราะอาจมีสารเคมีตกค้าง",
        "en": "Do not eat flowers not grown for eating; they may carry chemical residue"
      }
    ]
  },
  {
    "id": "hibiscus",
    "photo": "hibiscus.jpg",
    "emoji": "🌺",
    "th": "ชบา",
    "en": "Hibiscus",
    "sci": "Hibiscus rosa-sinensis",
    "author": "L.",
    "family": "MALVACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "บานวันเดียว"
      },
      {
        "cls": "tag-orn-green",
        "th": "ทำรั้วสวย"
      }
    ],
    "group": {
      "th": "ไม้ดอกไทย",
      "en": "Thai flowering plant"
    },
    "highlight": {
      "th": "ดอกใหญ่หลายสี แดง ชมพู ส้ม เหลือง",
      "en": "Large flowers in red, pink, orange, yellow"
    },
    "light": {
      "th": "แดดเต็มวัน",
      "en": "Full sun"
    },
    "water": {
      "th": "รดน้ำสม่ำเสมอ",
      "en": "Water regularly"
    },
    "props": [
      {
        "th": "ไม้พุ่มดอกใหญ่หลายสี ทยอยบานได้ตลอดปี",
        "en": "A shrub with big flowers in many colors that bloom through the year"
      },
      {
        "th": "ดอกแต่ละดอกบานเพียงวันเดียวแล้วโรย",
        "en": "Each flower lasts only one day"
      },
      {
        "th": "ปลูกเป็นรั้วหรือไม้ประดับสวน ตัดแต่งทรงได้ง่าย",
        "en": "Used for hedges and garden color; easy to trim into shape"
      },
      {
        "th": "ตามภูมิปัญญาพื้นบ้าน ใช้ใบและดอกขยี้สระผม",
        "en": "In folk wisdom, leaves and flowers are crushed and used as a hair wash"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการปักชำหรือตอนกิ่ง",
        "en": "Propagate by cuttings or air-layering"
      },
      {
        "th": "วางในที่แดดเต็มวัน และรดน้ำสม่ำเสมอ",
        "en": "Give full sun and regular water"
      },
      {
        "th": "ตัดแต่งกิ่งหลังดอกชุดใหญ่ เพื่อให้แตกกิ่งใหม่และออกดอกมากขึ้น",
        "en": "Prune after a big flush of flowers so it branches and blooms more"
      }
    ],
    "cautions": [
      {
        "th": "เพลี้ยแป้งและเพลี้ยไฟชอบทำลายดอกตูม",
        "en": "Mealybugs and thrips often attack flower buds"
      },
      {
        "th": "ถ้าขาดน้ำ ดอกตูมจะร่วงก่อนบาน",
        "en": "If it gets too dry, buds drop before opening"
      },
      {
        "th": "ถ้าปลูกเป็นรั้ว ต้องตัดแต่งเป็นประจำให้ทรงเรียบร้อย",
        "en": "A hedge needs regular trimming to stay tidy"
      }
    ]
  },
  {
    "id": "jasmine",
    "photo": "jasmine.jpg",
    "emoji": "🤍",
    "th": "มะลิ",
    "en": "Jasmine",
    "sci": "Jasminum sambac",
    "author": "(L.) Aiton",
    "family": "OLEACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ดอกหอมขาว"
      },
      {
        "cls": "tag-orn-green",
        "th": "ดอกไม้วันแม่"
      }
    ],
    "group": {
      "th": "ไม้ดอกไทย",
      "en": "Thai flowering plant"
    },
    "highlight": {
      "th": "ดอกสีขาว กลิ่นหอมเย็น",
      "en": "White, cool-scented flowers"
    },
    "light": {
      "th": "แดดเต็มวัน",
      "en": "Full sun"
    },
    "water": {
      "th": "รดทุกวัน ดินต้องระบายน้ำดี",
      "en": "Water daily in well-drained soil"
    },
    "props": [
      {
        "th": "ดอกสีขาวกลิ่นหอมเย็น มักบานในช่วงเย็นถึงกลางคืน",
        "en": "White, cool-scented flowers that usually open in the evening and night"
      },
      {
        "th": "ใช้ร้อยมาลัย ไหว้พระ และเป็นดอกไม้สัญลักษณ์ของวันแม่",
        "en": "Used for garlands and offerings, and a symbol of Mother's Day"
      },
      {
        "th": "ใช้อบกลิ่นขนมไทย ทำน้ำลอยดอกมะลิ และอบกลิ่นชา",
        "en": "Used to scent Thai desserts, jasmine-flower water and tea"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการปักชำหรือตอนกิ่ง",
        "en": "Propagate by cuttings or air-layering"
      },
      {
        "th": "วางในที่แดดเต็มวัน ใช้ดินร่วนที่ระบายน้ำดี และรดน้ำตอนเช้า",
        "en": "Give full sun, loose well-drained soil, and water in the morning"
      },
      {
        "th": "ตัดแต่งกิ่งและใส่ปุ๋ยเป็นระยะ เพื่อกระตุ้นให้ออกดอก",
        "en": "Prune and feed from time to time to encourage flowers"
      }
    ],
    "cautions": [
      {
        "th": "ดินแฉะทำให้รากเน่า",
        "en": "Soggy soil makes the roots rot"
      },
      {
        "th": "หนอนเจาะดอกชอบมากัดกินดอกตูม ควรหมั่นสังเกต",
        "en": "Flower-boring caterpillars eat the buds; check often"
      },
      {
        "th": "ถ้าจะใช้ทำอาหาร ต้องใช้ดอกที่ปลูกแบบปลอดสารเคมีเท่านั้น",
        "en": "For cooking, use only flowers grown without chemicals"
      }
    ]
  },
  {
    "id": "ixora",
    "photo": "ixora.jpg",
    "emoji": "💮",
    "th": "เข็ม",
    "en": "Ixora",
    "sci": "Ixora chinensis",
    "author": "Lam.",
    "family": "RUBIACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ดอกไม้ไหว้ครู"
      },
      {
        "cls": "tag-orn-green",
        "th": "ทนแดดจัด"
      }
    ],
    "group": {
      "th": "ไม้ดอกไทย",
      "en": "Thai flowering plant"
    },
    "highlight": {
      "th": "ช่อดอกกลมสีแดง ส้ม ชมพู",
      "en": "Round flower clusters in red, orange, pink"
    },
    "light": {
      "th": "แดดจัดถึงรำไร",
      "en": "Full sun to bright shade"
    },
    "water": {
      "th": "รดสม่ำเสมอ ทนแล้งได้พอสมควร",
      "en": "Water regularly; fairly drought tolerant"
    },
    "props": [
      {
        "th": "ดอกเล็กๆ รวมกันเป็นช่อกลม สีแดง ส้ม ชมพู หรือเหลือง",
        "en": "Tiny flowers form round clusters in red, orange, pink or yellow"
      },
      {
        "th": "นิยมใช้ดอกเข็มไหว้ครู เพราะปลายดอกแหลม เปรียบกับความฉลาดเฉียบแหลม",
        "en": "Used in Thai teacher-honoring ceremonies; the pointed buds stand for sharp wisdom"
      },
      {
        "th": "ปลูกเป็นพุ่มเตี้ยหรือรั้วเตี้ย และทนแดดได้ดี",
        "en": "Makes a low shrub or hedge and handles sun well"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการปักชำหรือตอนกิ่ง",
        "en": "Propagate by cuttings or air-layering"
      },
      {
        "th": "วางในที่แดดจัด ใช้ดินร่วนที่เป็นกรดอ่อนๆ",
        "en": "Give strong sun and slightly acidic loose soil"
      },
      {
        "th": "ตัดแต่งหลังออกดอก เพื่อให้พุ่มแน่นและออกดอกรอบใหม่",
        "en": "Trim after flowering so the bush stays dense and blooms again"
      }
    ],
    "cautions": [
      {
        "th": "ถ้าดินเป็นด่างหรือขาดธาตุเหล็ก ใบจะเหลือง",
        "en": "In alkaline or iron-poor soil the leaves turn yellow"
      },
      {
        "th": "เพลี้ยไฟชอบทำลายดอกอ่อน",
        "en": "Thrips like to attack young flowers"
      }
    ]
  },
  {
    "id": "cassiafistula",
    "photo": "cassiafistula.jpg",
    "emoji": "🌳",
    "th": "ราชพฤกษ์",
    "en": "Golden Shower Tree",
    "sci": "Cassia fistula",
    "author": "L.",
    "family": "FABACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ดอกไม้ประจำชาติ"
      },
      {
        "cls": "tag-orn-green",
        "th": "ช่อเหลืองระย้า"
      }
    ],
    "group": {
      "th": "ไม้มงคลและความเชื่อ",
      "en": "Lucky & traditional plant"
    },
    "highlight": {
      "th": "ช่อดอกสีเหลืองห้อยระย้า",
      "en": "Hanging yellow flower clusters"
    },
    "light": {
      "th": "แดดเต็มวัน",
      "en": "Full sun"
    },
    "water": {
      "th": "ต้นเล็กรดสม่ำเสมอ ต้นใหญ่ทนแล้ง",
      "en": "Water young trees regularly; mature trees tolerate drought"
    },
    "props": [
      {
        "th": "เป็นดอกไม้ประจำชาติไทย",
        "en": "The national flower of Thailand"
      },
      {
        "th": "ช่อดอกสีเหลืองห้อยระย้า ออกดอกสวยในช่วงหน้าร้อน",
        "en": "Hanging yellow flower clusters bloom in the hot season"
      },
      {
        "th": "ฝักยาวสีน้ำตาลเข้มคล้ายแท่งกลม เนื้อในฝัก (คูน) ใช้เป็นยาระบายในตำรายาไทย",
        "en": "Long dark pods; the pulp (khun) is a laxative in Thai folk medicine"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยเมล็ด โดยแช่น้ำหรือกรีดเปลือกเมล็ดให้งอกง่ายขึ้น",
        "en": "Grow from seeds, soaking or nicking the seed coat first so they sprout easily"
      },
      {
        "th": "ปลูกกลางแจ้งในที่กว้าง ต้นเล็กรดน้ำสม่ำเสมอ",
        "en": "Plant outdoors in open space and water young trees regularly"
      },
      {
        "th": "ต้นผลัดใบก่อนออกดอก แล้วช่อดอกจึงบานเต็มต้น",
        "en": "The tree sheds leaves before blooming, then flowers fill the whole crown"
      }
    ],
    "cautions": [
      {
        "th": "เนื้อในฝักและเมล็ดมีฤทธิ์ระบาย ห้ามกินเอง",
        "en": "Pod pulp and seeds act as a laxative; do not eat them"
      },
      {
        "th": "เป็นไม้ต้นใหญ่ รากและทรงพุ่มแผ่กว้าง ไม่ควรปลูกชิดบ้าน",
        "en": "A big tree with spreading roots and crown; do not plant it close to a house"
      },
      {
        "th": "ฝักแก่ที่หล่นอาจตกใส่คนด้านล่างได้ ควรระวัง",
        "en": "Old pods may fall on people below; be careful"
      }
    ]
  },
  {
    "id": "bambusavulgaris",
    "photo": "bambusavulgaris.jpg",
    "emoji": "🎋",
    "th": "ไผ่สีสุก",
    "en": "Common Bamboo",
    "sci": "Bambusa vulgaris",
    "author": "Schrad. ex J.C.Wendl.",
    "family": "POACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ไม้มงคลนาม"
      },
      {
        "cls": "tag-orn-green",
        "th": "ลำสีเหลืองสด"
      }
    ],
    "group": {
      "th": "ไม้มงคลและความเชื่อ",
      "en": "Lucky & traditional plant"
    },
    "highlight": {
      "th": "ลำสีเหลืองสด ปลูกเป็นกอ",
      "en": "Bright yellow culms in clumps"
    },
    "light": {
      "th": "แดดเต็มวัน",
      "en": "Full sun"
    },
    "water": {
      "th": "รดสม่ำเสมอ โดยเฉพาะหน้าแล้ง",
      "en": "Water regularly, especially in the dry season"
    },
    "props": [
      {
        "th": "ไผ่กอใหญ่ ลำสีเหลืองสด มักมีลายเขียวแซม",
        "en": "A large clumping bamboo with bright yellow culms, often with green stripes"
      },
      {
        "th": "ชื่อ \"สีสุก\" ฟังเป็นมงคล คนไทยจึงนิยมปลูกไว้ในบ้านตามความเชื่อ",
        "en": "The name \"Si Suk\" sounds auspicious, so Thais traditionally plant it at home"
      },
      {
        "th": "โตเร็ว ให้ร่มเงาและกันลม ลำใช้ทำของใช้หรือหัตถกรรมได้",
        "en": "Grows fast, gives shade and wind protection, and its culms make crafts"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการแยกเหง้าหรือปักชำลำ",
        "en": "Propagate by dividing rhizomes or cutting culms"
      },
      {
        "th": "วางในที่แดดเต็มวัน ดินร่วนชุ่มชื้น และรดน้ำสม่ำเสมอ",
        "en": "Give full sun, moist loose soil and regular water"
      },
      {
        "th": "ตัดลำแก่ออกบ้าง เพื่อให้กอโปร่งและแตกหน่อใหม่",
        "en": "Cut out some old culms to keep the clump open and sprouting"
      }
    ],
    "cautions": [
      {
        "th": "กอแผ่กว้างขึ้นทุกปี ควรเว้นระยะจากบ้านและรั้ว",
        "en": "The clump widens every year; keep it away from houses and fences"
      },
      {
        "th": "ใบร่วงมาก ต้องกวาดบ่อย",
        "en": "It drops lots of leaves and needs frequent sweeping"
      },
      {
        "th": "ลำที่ตัดแล้วมีคม ระวังเวลาตัดแต่ง",
        "en": "Cut culms are sharp; be careful when trimming"
      }
    ]
  },
  {
    "id": "murraya",
    "photo": "murraya.jpg",
    "emoji": "🌿",
    "th": "แก้ว",
    "en": "Orange Jasmine",
    "sci": "Murraya paniculata",
    "author": "(L.) Jack",
    "family": "RUTACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ดอกหอมขาว"
      },
      {
        "cls": "tag-orn-green",
        "th": "ตัดแต่งทรงได้"
      }
    ],
    "group": {
      "th": "ไม้มงคลและความเชื่อ",
      "en": "Lucky & traditional plant"
    },
    "highlight": {
      "th": "ดอกขาวหอม ใบเขียวเป็นมัน",
      "en": "Fragrant white flowers, glossy leaves"
    },
    "light": {
      "th": "แดดเต็มวันถึงแดดรำไร",
      "en": "Full sun to bright shade"
    },
    "water": {
      "th": "รดน้ำสม่ำเสมอ",
      "en": "Water regularly"
    },
    "props": [
      {
        "th": "ไม้พุ่มใบเขียวเป็นมัน ดอกสีขาวหอมละมุน ออกดอกได้หลายรอบต่อปี",
        "en": "A glossy-leaved shrub with sweet white flowers, blooming several times a year"
      },
      {
        "th": "ตัดแต่งเป็นรั้วหรือรูปทรงต่างๆ ได้ง่าย",
        "en": "Easy to trim into hedges or shapes"
      },
      {
        "th": "ผลสุกสีแดงสด และคนไทยถือว่าชื่อ \"แก้ว\" เป็นมงคล",
        "en": "Ripe fruits turn bright red, and the name \"Kaew\" is seen as lucky in Thailand"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยเมล็ดหรือปักชำกิ่ง",
        "en": "Propagate from seeds or cuttings"
      },
      {
        "th": "วางในที่แดดเต็มวันถึงรำไร และรดน้ำสม่ำเสมอ",
        "en": "Give full sun to bright shade and regular water"
      },
      {
        "th": "ตัดแต่งทรงหลังออกดอก",
        "en": "Shape the bush after it flowers"
      }
    ],
    "cautions": [
      {
        "th": "ผลสีแดงสดอาจล่อให้เด็กหยิบกิน ควรสอนไม่ให้กินผลไม้ที่ไม่รู้จัก",
        "en": "Bright red fruits may tempt kids; teach them not to eat unknown fruits"
      },
      {
        "th": "บางครั้งมีหนอนผีเสื้อมากินใบ ควรหมั่นสังเกต",
        "en": "Butterfly caterpillars sometimes eat the leaves; check from time to time"
      }
    ]
  },
  {
    "id": "bostonfern",
    "photo": "bostonfern.jpg",
    "emoji": "🌿",
    "th": "เฟิร์น",
    "en": "Boston Fern",
    "sci": "Nephrolepis exaltata",
    "author": "(L.) Schott",
    "family": "NEPHROLEPIDACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ใบเขียวฟู"
      },
      {
        "cls": "tag-orn-green",
        "th": "ชอบความชื้น"
      }
    ],
    "group": {
      "th": "ไม้จัดสวน",
      "en": "Garden & indoor plant"
    },
    "highlight": {
      "th": "ใบเขียวฟูโค้งเป็นพุ่ม",
      "en": "Arching, feathery green fronds"
    },
    "light": {
      "th": "แดดรำไร",
      "en": "Bright shade"
    },
    "water": {
      "th": "รักษาความชื้น ไม่ให้ดินแห้งสนิท",
      "en": "Keep it moist; do not let soil dry out"
    },
    "props": [
      {
        "th": "ใบย่อยเรียงสองข้างก้านโค้งงามเป็นพุ่มฟู",
        "en": "Leaflets line both sides of arching stalks to form a full clump"
      },
      {
        "th": "เฟิร์นไม่มีดอก แต่สืบพันธุ์ด้วยสปอร์",
        "en": "Ferns have no flowers and reproduce by spores"
      },
      {
        "th": "เหมาะปลูกแขวนระเบียงหรือวางมุมบ้านที่มีแสงรำไร",
        "en": "Great for hanging on a balcony or a bright-shade corner"
      },
      {
        "th": "โดยทั่วไปไม่จัดเป็นพืชมีพิษต่อสัตว์เลี้ยง",
        "en": "Generally not considered toxic to pets"
      }
    ],
    "usage": [
      {
        "th": "วางในที่แสงรำไรหรือแดดเช้า",
        "en": "Place in bright shade or morning sun"
      },
      {
        "th": "ใช้ดินร่วนผสมใบไม้ผุหรือกาบมะพร้าวสับ ที่เก็บความชื้นแต่ระบายน้ำดี",
        "en": "Use loose soil mixed with leaf mold or chopped coconut husk: moist yet well drained"
      },
      {
        "th": "รดน้ำสม่ำเสมอ และพ่นละอองน้ำที่ใบเมื่ออากาศแห้ง",
        "en": "Water regularly and mist the fronds when the air is dry"
      }
    ],
    "cautions": [
      {
        "th": "ถูกแดดจัดหรือขาดน้ำ ปลายใบจะไหม้เหลือง",
        "en": "Strong sun or thirst makes the frond tips brown"
      },
      {
        "th": "ใบแก่ร่วงบ่อย ควรตัดทิ้งเพื่อให้ต้นดูสวย",
        "en": "Old fronds drop often; trim them off to keep it tidy"
      }
    ]
  },
  {
    "id": "pothos",
    "photo": "pothos.jpg",
    "emoji": "🍃",
    "th": "พลูด่าง",
    "en": "Golden Pothos",
    "sci": "Epipremnum aureum",
    "author": "(Linden & André) G.S.Bunting",
    "family": "ARACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ใบด่างสวย"
      },
      {
        "cls": "tag-orn-green",
        "th": "ปลูกในน้ำได้"
      }
    ],
    "group": {
      "th": "ไม้จัดสวน",
      "en": "Garden & indoor plant"
    },
    "highlight": {
      "th": "ใบหัวใจด่างเหลืองเขียว เลื้อยยาว",
      "en": "Heart-shaped green-and-yellow leaves on long vines"
    },
    "light": {
      "th": "แสงรำไร ทนที่แสงน้อยได้",
      "en": "Bright shade; tolerates low light"
    },
    "water": {
      "th": "รดเมื่อผิวดินแห้ง",
      "en": "Water when the topsoil is dry"
    },
    "props": [
      {
        "th": "ไม้เลื้อยใบรูปหัวใจ สีเขียวด่างเหลือง",
        "en": "A climbing vine with heart-shaped green-and-yellow leaves"
      },
      {
        "th": "ทนแสงน้อย เหมาะปลูกในบ้าน",
        "en": "Tolerates low light, so it suits indoors"
      },
      {
        "th": "ปักชำง่ายมาก และปลูกในแก้วน้ำแบบไม้น้ำได้",
        "en": "Very easy to root, and it can grow in a glass of water"
      }
    ],
    "usage": [
      {
        "th": "ตัดกิ่งที่มีข้อ แล้วปักในน้ำหรือดินชื้นจนรากงอก",
        "en": "Cut a stem with a node and set it in water or damp soil until roots appear"
      },
      {
        "th": "วางในที่แสงรำไร และรดน้ำเมื่อผิวดินแห้ง",
        "en": "Keep in bright shade and water when the topsoil is dry"
      },
      {
        "th": "ให้เกาะหลักหรือปล่อยห้อยลงมาจากกระถางแขวน",
        "en": "Let it climb a pole or hang from a basket"
      }
    ],
    "cautions": [
      {
        "th": "ทุกส่วนมีผลึกแคลเซียมออกซาเลต ถ้ากินจะระคายปาก ลิ้น และคอ เป็นอันตรายกับเด็กเล็กและสัตว์เลี้ยง",
        "en": "All parts contain calcium oxalate crystals that irritate the mouth and throat; harmful to small children and pets if eaten"
      },
      {
        "th": "พลูด่างไม่ใช่พลูที่ใช้กินกับหมาก และห้ามนำมากิน",
        "en": "Pothos is not the betel leaf used with areca nut; never eat it"
      },
      {
        "th": "ยางอาจทำให้ผิวบางคนระคายเคือง ควรล้างมือหลังตัดแต่ง",
        "en": "The sap may irritate some people's skin; wash hands after trimming"
      }
    ]
  },
  {
    "id": "yellowpalm",
    "photo": "yellowpalm.jpg",
    "emoji": "🌴",
    "th": "หมากเหลือง",
    "en": "Golden Cane Palm",
    "sci": "Dypsis lutescens",
    "author": "(H.Wendl.) Beentje & J.Dransf.",
    "family": "ARECACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ก้านใบสีทอง"
      },
      {
        "cls": "tag-orn-green",
        "th": "ปาล์มกอสวย"
      }
    ],
    "group": {
      "th": "ไม้จัดสวน",
      "en": "Garden & indoor plant"
    },
    "highlight": {
      "th": "ก้านใบสีเหลืองทอง ใบฟูโค้ง",
      "en": "Golden stalks with arching leaves"
    },
    "light": {
      "th": "แดดเช้าถึงแดดรำไร",
      "en": "Morning sun to bright shade"
    },
    "water": {
      "th": "รดสม่ำเสมอ ให้ดินชื้นพอเหมาะ",
      "en": "Water regularly; keep soil evenly moist"
    },
    "props": [
      {
        "th": "ปาล์มกอ มีหลายลำต้นรวมเป็นพุ่ม ก้านใบสีเหลืองทอง ใบโค้งฟู",
        "en": "A clumping palm with many stems, golden leaf stalks and arching fronds"
      },
      {
        "th": "นิยมปลูกประดับสวนและริมรั้ว",
        "en": "Popular in gardens and along fences"
      },
      {
        "th": "ปลูกในกระถางไว้ในบ้านได้ถ้ามีแสงเพียงพอ",
        "en": "Can be grown in a pot indoors if there is enough light"
      }
    ],
    "usage": [
      {
        "th": "ขยายพันธุ์ด้วยการแยกหน่อหรือเพาะเมล็ด",
        "en": "Propagate by dividing suckers or sowing seeds"
      },
      {
        "th": "วางในที่แดดเช้าหรือแดดรำไร ใช้ดินร่วนที่ระบายน้ำดี",
        "en": "Give morning sun or bright shade and loose, well-drained soil"
      },
      {
        "th": "รดน้ำสม่ำเสมอไม่ให้แฉะ และให้ปุ๋ยสูตรสำหรับปาล์ม",
        "en": "Water regularly without making it soggy, and feed with palm fertilizer"
      }
    ],
    "cautions": [
      {
        "th": "อากาศแห้งหรือขาดน้ำ ปลายใบจะไหม้",
        "en": "Dry air or thirst scorches the leaf tips"
      },
      {
        "th": "เป็นไม้กอที่แผ่กว้างขึ้น ควรเว้นระยะปลูก",
        "en": "The clump spreads wider; leave enough space"
      },
      {
        "th": "โดยทั่วไปไม่จัดเป็นพืชมีพิษต่อสัตว์เลี้ยง",
        "en": "Generally not considered toxic to pets"
      }
    ]
  },
  {
    "id": "snakeplant",
    "photo": "snakeplant.jpg",
    "emoji": "🪴",
    "th": "ลิ้นมังกร",
    "en": "Snake Plant",
    "sci": "Dracaena trifasciata",
    "author": "(Prain) Mabb.",
    "family": "ASPARAGACEAE",
    "tags": [
      {
        "cls": "tag-orn-pink",
        "th": "ใบลายสวย"
      },
      {
        "cls": "tag-orn-green",
        "th": "ดูแลง่ายมาก"
      }
    ],
    "group": {
      "th": "ไม้จัดสวน",
      "en": "Garden & indoor plant"
    },
    "highlight": {
      "th": "ใบแข็งตั้งตรง มีลายพาดขวาง",
      "en": "Stiff upright leaves with banded patterns"
    },
    "light": {
      "th": "ทนทั้งแดดและร่ม",
      "en": "Tolerates both sun and shade"
    },
    "water": {
      "th": "รดน้อย สัปดาห์ละครั้ง",
      "en": "Water lightly, about once a week"
    },
    "props": [
      {
        "th": "ใบแข็งตั้งตรงรูปดาบ มีลายพาดขวางสีเขียวเข้มและอ่อน",
        "en": "Stiff sword-shaped leaves with dark and light green bands"
      },
      {
        "th": "ทนแล้งทนร่ม ดูแลง่ายมาก เหมาะกับมือใหม่",
        "en": "Handles drought and shade; very easy, ideal for beginners"
      },
      {
        "th": "ขยายพันธุ์ด้วยการแยกหน่อหรือตัดใบปักชำ",
        "en": "Propagate by dividing pups or cutting leaves"
      }
    ],
    "usage": [
      {
        "th": "ปลูกในดินระบายน้ำดี เช่น ดินผสมทราย",
        "en": "Plant in well-drained soil, such as soil mixed with sand"
      },
      {
        "th": "รดน้ำน้อยๆ ประมาณสัปดาห์ละครั้ง เมื่อดินแห้งสนิท",
        "en": "Water lightly about once a week, only when the soil is completely dry"
      },
      {
        "th": "วางใกล้หน้าต่างหรือที่แสงรำไร ต้นโตแล้วแยกหน่อได้",
        "en": "Place near a window or in bright shade; divide pups when it grows big"
      }
    ],
    "cautions": [
      {
        "th": "รดน้ำมากเกินไปทำให้รากเน่า เป็นความผิดพลาดที่พบบ่อยที่สุด",
        "en": "Overwatering makes roots rot; it is the most common mistake"
      },
      {
        "th": "ถ้ากินจะเป็นพิษอ่อนๆ ทำให้คลื่นไส้อาเจียน ทั้งคนและสัตว์เลี้ยง",
        "en": "Mildly toxic if eaten, causing nausea and vomiting in people and pets"
      },
      {
        "th": "ปลายใบแหลม ระวังตำมือและตา",
        "en": "Leaf tips are pointy; watch your hands and eyes"
      }
    ]
  }
];
