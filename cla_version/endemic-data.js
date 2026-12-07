// endemic-data.js — ข้อมูลของพืชหายาก & ถิ่นเดียวแต่ละชนิด (ใช้กับ endemic-detail.html)
// เพิ่ม/แก้ข้อมูลที่ไฟล์นี้ที่เดียว หน้ารายละเอียดจะอัปเดตเอง
// photo = ชื่อไฟล์รูปจริงในโฟลเดอร์ img/endemic/   (ชื่อต้องตรงเป๊ะ รวมนามสกุล)
// รูป 8-bit ใส่ที่ img/endemic/8bit/<ชื่อไฟล์รูปจริงไม่รวมนามสกุล>_8bit.png  เช่น photo "nepenthes.jpg" -> nepenthes_8bit.png
// ถ้ายังไม่มีไฟล์รูป หน้าเว็บจะโชว์ emoji แทนให้เอง
window.ENDEMICS = [
  {
    "id": "magnoliasirindhorniae",
    "photo": "magnoliasirindhorniae.jpg",
    "emoji": "🤍",
    "th": "จำปีสิรินธร",
    "en": "Sirindhorn's Magnolia",
    "sci": "Magnolia sirindhorniae",
    "author": "Noot. & Chalermglin",
    "family": "MAGNOLIACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ถิ่นเดียวของไทย"
      },
      {
        "cls": "tag-end-green",
        "th": "ไม้ยืนต้นดอกหอม"
      }
    ],
    "group": {
      "th": "พืชถิ่นเดียว",
      "en": "Endemic plant"
    },
    "highlight": {
      "th": "ดอกสีขาวนวลกลิ่นหอม",
      "en": "Creamy-white fragrant flowers"
    },
    "habitat": {
      "th": "ป่าดิบเขาในประเทศไทย",
      "en": "Montane forests of Thailand"
    },
    "status": {
      "th": "พบเฉพาะในประเทศไทย หายากมาก",
      "en": "Found only in Thailand; very rare"
    },
    "props": [
      {
        "th": "เป็นพืชถิ่นเดียวของไทย คือไม่พบตามธรรมชาติที่ประเทศอื่นในโลก",
        "en": "A Thai endemic: it grows wild nowhere else in the world"
      },
      {
        "th": "ดอกสีขาวนวลกลิ่นหอม เป็นไม้ตระกูลเดียวกับจำปีและจำปา",
        "en": "Creamy-white fragrant flowers; a relative of the champak and michelia trees"
      },
      {
        "th": "ชื่อของต้นไม้นี้ตั้งขึ้นเพื่อเป็นเกียรติแก่สมเด็จพระกนิษฐาธิราชเจ้า กรมสมเด็จพระเทพรัตนราชสุดาฯ",
        "en": "Its name honours HRH Princess Maha Chakri Sirindhorn"
      }
    ],
    "usage": [
      {
        "th": "ถ้าอยากช่วยอนุรักษ์ ให้สนับสนุนสวนพฤกษศาสตร์ที่ขยายพันธุ์ต้นไม้ชนิดนี้อย่างถูกต้อง",
        "en": "To help, support botanical gardens that propagate this tree properly"
      },
      {
        "th": "ชอบอากาศเย็นชื้น ดินร่วนระบายน้ำดี และแสงแดดรำไร",
        "en": "Likes cool, moist air, well-drained soil and dappled light"
      },
      {
        "th": "ปลูกเป็นไม้ยืนต้นในที่กว้าง เพราะโตเป็นต้นไม้ขนาดใหญ่",
        "en": "Plant in a large space, because it grows into a big tree"
      }
    ],
    "cautions": [
      {
        "th": "เป็นพืชหายาก ห้ามเก็บกิ่ง ดอก หรือขุดต้นจากป่า",
        "en": "It is rare: never pick its flowers or twigs, or dig it up from the forest"
      },
      {
        "th": "ต้นอ่อนโตช้าและต้องการอากาศเย็น ปลูกในที่ร้อนจัดอาจไม่รอด",
        "en": "Seedlings grow slowly and need cool air; very hot places may kill them"
      }
    ]
  },
  {
    "id": "kerriodoxa",
    "photo": "kerriodoxa.jpg",
    "emoji": "🌴",
    "th": "ปาล์มเจ้าเมืองถลาง",
    "en": "Kerr's Fan Palm",
    "sci": "Kerriodoxa elegans",
    "author": "J.Dransf.",
    "family": "ARECACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ถิ่นเดียวของไทย"
      },
      {
        "cls": "tag-end-green",
        "th": "ใบพัดใต้ใบสีเงิน"
      }
    ],
    "group": {
      "th": "พืชถิ่นเดียว",
      "en": "Endemic plant"
    },
    "highlight": {
      "th": "ใบพัดกลมใต้ใบสีขาวนวลเงิน",
      "en": "Round fan leaves with a silvery underside"
    },
    "habitat": {
      "th": "ป่าดิบชื้นทางภาคใต้ของไทย",
      "en": "Humid evergreen forests of southern Thailand"
    },
    "status": {
      "th": "พบเฉพาะในประเทศไทย หายากในธรรมชาติ",
      "en": "Found only in Thailand; rare in the wild"
    },
    "props": [
      {
        "th": "ปาล์มใบพัดที่พบเฉพาะในภาคใต้ของไทย ไม่พบตามธรรมชาติที่อื่นในโลก",
        "en": "A fan palm that grows wild only in southern Thailand"
      },
      {
        "th": "ใบกลมแผ่เป็นพัด ด้านล่างของใบสีขาวนวลเป็นประกายเงินสวยงาม",
        "en": "Its round fan-shaped leaves are silvery-white underneath"
      },
      {
        "th": "ชื่อสกุล Kerriodoxa ตั้งเป็นเกียรติแก่ ดร.เอ.เอฟ.จี. เคอร์ นักพฤกษศาสตร์ผู้สำรวจพรรณไม้ไทย",
        "en": "The genus name Kerriodoxa honours Dr A.F.G. Kerr, who explored Thailand's plants"
      }
    ],
    "usage": [
      {
        "th": "เป็นปาล์มประดับยอดนิยมในสวนและรีสอร์ต ซื้อต้นที่ขยายพันธุ์จากเพาะเลี้ยงเท่านั้น",
        "en": "A popular garden palm; buy only nursery-grown plants"
      },
      {
        "th": "ชอบร่มเงารำไรและอากาศชื้น ดินร่วนซุยระบายน้ำดี",
        "en": "Likes light shade, humid air and loose, well-drained soil"
      },
      {
        "th": "รดน้ำให้ดินชุ่มสม่ำเสมอ แต่ไม่ให้น้ำขังที่โคนต้น",
        "en": "Keep soil evenly moist, but never let water stand at the base"
      }
    ],
    "cautions": [
      {
        "th": "เมล็ดงอกช้า และต้นอ่อนโตช้ามาก ต้องใจเย็น",
        "en": "Seeds sprout slowly and seedlings grow very slowly, so be patient"
      },
      {
        "th": "แดดแรงจัดทำให้ใบไหม้ ควรปลูกในที่มีร่มเงา",
        "en": "Harsh sun scorches the leaves, so give it some shade"
      }
    ]
  },
  {
    "id": "impatienschiangdaoensis",
    "photo": "impatienschiangdaoensis.jpg",
    "emoji": "🌸",
    "th": "เทียนเชียงดาว",
    "en": "Chiang Dao Balsam",
    "sci": "Impatiens chiangdaoensis",
    "author": "T.Shimizu",
    "family": "BALSAMINACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "พบที่ดอยเชียงดาว"
      },
      {
        "cls": "tag-end-green",
        "th": "ฝักดีดเมล็ด"
      }
    ],
    "group": {
      "th": "พืชถิ่นเดียว",
      "en": "Endemic plant"
    },
    "highlight": {
      "th": "ไม้เทียนขนาดเล็กจากดอยเชียงดาว",
      "en": "A small balsam from Doi Chiang Dao"
    },
    "habitat": {
      "th": "ดอยเชียงดาว จังหวัดเชียงใหม่",
      "en": "Doi Chiang Dao, Chiang Mai"
    },
    "status": {
      "th": "พบเฉพาะที่ดอยเชียงดาว หายากมาก",
      "en": "Found only at Doi Chiang Dao; very rare"
    },
    "props": [
      {
        "th": "เป็นพืชถิ่นเดียวที่พบเฉพาะบนดอยเชียงดาว จังหวัดเชียงใหม่",
        "en": "An endemic found only on Doi Chiang Dao in Chiang Mai"
      },
      {
        "th": "อยู่ในสกุลเทียนหรือ Impatiens ที่ฝักแก่จะดีดเมล็ดกระเด็นออกไปเมื่อถูกแตะเบาๆ",
        "en": "Like other Impatiens, its ripe pods flick their seeds out when touched"
      },
      {
        "th": "เป็นพืชล้มลุกขนาดเล็ก ชอบอากาศเย็นและความชื้นสูงบนภูเขา",
        "en": "A small herb that likes cool, humid mountain air"
      }
    ],
    "usage": [
      {
        "th": "พืชชนิดนี้ปลูกเลี้ยงยากมาก ควรปล่อยให้อยู่ในถิ่นธรรมชาติเป็นหลัก",
        "en": "Very hard to grow at home, so it is best left in its natural home"
      },
      {
        "th": "ถ้าต้องการปลูกเทียนชนิดอื่นที่หาง่าย ให้เลือกที่ร่มและดินชื้น",
        "en": "For easier balsams, choose a shady spot with damp soil"
      },
      {
        "th": "ช่วยอนุรักษ์โดยไม่เหยียบย่ำหรือเด็ดพืชเมื่อไปเดินป่า",
        "en": "Help by not trampling or picking plants on hikes"
      }
    ],
    "cautions": [
      {
        "th": "ห้ามเก็บหรือขุดพืชออกจากพื้นที่อุทยานหรือป่าอนุรักษ์",
        "en": "Never collect or dig up plants in parks or protected forests"
      },
      {
        "th": "ถิ่นที่อยู่ถูกรบกวนง่าย ควรเดินตามเส้นทางที่กำหนดเท่านั้น",
        "en": "Its habitat is easily disturbed, so stay on marked trails"
      }
    ]
  },
  {
    "id": "paphiopedilumexul",
    "photo": "paphiopedilumexul.jpg",
    "emoji": "🌼",
    "th": "รองเท้านารีคางกบ",
    "en": "Southern Lady's Slipper Orchid",
    "sci": "Paphiopedilum exul",
    "author": "(Ridl.) Rolfe",
    "family": "ORCHIDACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "กล้วยไม้ป่าหายาก"
      },
      {
        "cls": "tag-end-green",
        "th": "กลีบปากรูปถุง"
      }
    ],
    "group": {
      "th": "พืชถิ่นเดียว",
      "en": "Endemic plant"
    },
    "highlight": {
      "th": "กลีบปากเป็นถุงคล้ายรองเท้า",
      "en": "A pouch-shaped lip like a little shoe"
    },
    "habitat": {
      "th": "ภูเขาหินปูนในภาคใต้ของไทย",
      "en": "Limestone hills of southern Thailand"
    },
    "status": {
      "th": "หายากมาก อยู่ในบัญชีควบคุมการค้าระหว่างประเทศ",
      "en": "Very rare; trade is controlled internationally"
    },
    "props": [
      {
        "th": "เป็นกล้วยไม้รองเท้านารีที่พบทางภาคใต้ของไทย",
        "en": "A lady's slipper orchid from southern Thailand"
      },
      {
        "th": "กลีบปากของดอกเป็นถุงคล้ายรองเท้า ช่วยดักแมลงให้ผ่านไปช่วยผสมเกสร",
        "en": "Its pouch-shaped lip guides insects past the parts that pollinate it"
      },
      {
        "th": "เป็นกล้วยไม้ดิน ขึ้นตามซอกหินปูนที่มีใบไม้ผุสะสม",
        "en": "A ground orchid that grows in limestone crevices filled with leaf litter"
      }
    ],
    "usage": [
      {
        "th": "ถ้าอยากปลูก ให้ซื้อจากฟาร์มกล้วยไม้ที่เพาะเลี้ยงถูกกฎหมายเท่านั้น",
        "en": "To grow it, buy only legally propagated plants from orchid farms"
      },
      {
        "th": "ชอบแสงรำไร ลมโปร่ง และวัสดุปลูกที่ระบายน้ำดี",
        "en": "Likes dappled light, airy conditions and fast-draining mix"
      },
      {
        "th": "รดน้ำให้ชื้นสม่ำเสมอ ไม่ปล่อยให้แห้งสนิทหรือแฉะเกินไป",
        "en": "Keep evenly moist: never bone dry and never soggy"
      }
    ],
    "cautions": [
      {
        "th": "รองเท้านารีป่าถูกลักลอบเก็บจนเหลือน้อยมาก ห้ามเก็บจากป่า",
        "en": "Wild lady's slippers have been poached heavily; never take them from the forest"
      },
      {
        "th": "น้ำขังที่โคนทำให้รากเน่าได้ง่าย",
        "en": "Standing water makes the roots rot easily"
      }
    ]
  },
  {
    "id": "crinumthaianum",
    "photo": "crinumthaianum.jpg",
    "emoji": "💧",
    "th": "พลับพลึงธาร",
    "en": "Thai Water Crinum",
    "sci": "Crinum thaianum",
    "author": "J.Schulze",
    "family": "AMARYLLIDACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ถิ่นเดียวของไทย"
      },
      {
        "cls": "tag-end-green",
        "th": "พืชน้ำใบริบบิ้น"
      }
    ],
    "group": {
      "th": "พืชถิ่นเดียว",
      "en": "Endemic plant"
    },
    "highlight": {
      "th": "ใบยาวเป็นริบบิ้นใต้น้ำ ดอกขาวหอม",
      "en": "Long ribbon leaves underwater, fragrant white flowers"
    },
    "habitat": {
      "th": "ลำธารน้ำใสไหลเย็น จังหวัดระนอง",
      "en": "Clear, cool, flowing streams in Ranong"
    },
    "status": {
      "th": "พบเฉพาะในประเทศไทย ใกล้สูญพันธุ์ในธรรมชาติ",
      "en": "Found only in Thailand; threatened in the wild"
    },
    "props": [
      {
        "th": "เป็นพืชน้ำถิ่นเดียวของไทย พบตามลำธารน้ำใสในจังหวัดระนอง",
        "en": "A Thai endemic water plant found in clear streams of Ranong"
      },
      {
        "th": "ใบยาวเป็นแถบสีเขียวสดพลิ้วไปตามกระแสน้ำ ดอกสีขาวกลิ่นหอมชูพ้นผิวน้ำ",
        "en": "Bright green ribbon leaves sway in the current; fragrant white flowers rise above the water"
      },
      {
        "th": "เป็นไม้น้ำสำหรับตู้ปลาที่นิยม จึงมีการเพาะเลี้ยงขายถูกกฎหมาย",
        "en": "A popular aquarium plant, so legal nursery-grown stock is sold"
      }
    ],
    "usage": [
      {
        "th": "ปลูกในตู้หรืออ่างน้ำใสที่มีน้ำเย็นไหลเวียน ใช้ทรายหรือกรวดละเอียดรองพื้น",
        "en": "Grow in a tank or tub of clean, cool, circulating water over sand or fine gravel"
      },
      {
        "th": "ชอบแสงสว่างปานกลาง ไม่ชอบน้ำร้อนหรือน้ำขุ่น",
        "en": "Likes medium light; dislikes hot or cloudy water"
      },
      {
        "th": "เปลี่ยนน้ำบางส่วนสม่ำเสมอเพื่อให้น้ำสะอาดอยู่เสมอ",
        "en": "Change part of the water regularly to keep it clean"
      }
    ],
    "cautions": [
      {
        "th": "น้ำเสียและสารเคมีทำให้พืชชนิดนี้ตายง่าย",
        "en": "Polluted water and chemicals kill it easily"
      },
      {
        "th": "ห้ามขุดหัวจากลำธารธรรมชาติ เพราะทำให้พืชในถิ่นกำเนิดลดลง",
        "en": "Never dig bulbs from natural streams; that shrinks the wild population"
      }
    ]
  },
  {
    "id": "rafflesiakerrii",
    "photo": "rafflesiakerrii.jpg",
    "emoji": "🌺",
    "th": "บัวผุด",
    "en": "Kerr's Rafflesia",
    "sci": "Rafflesia kerrii",
    "author": "Meijer",
    "family": "RAFFLESIACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ดอกใหญ่ยักษ์"
      },
      {
        "cls": "tag-end-green",
        "th": "ไม่มีราก ลำต้น ใบ"
      }
    ],
    "group": {
      "th": "ไม้ดอกหายาก",
      "en": "Rare flowering plant"
    },
    "highlight": {
      "th": "ดอกยักษ์ที่เป็นพืชเบียน",
      "en": "A giant flower of a parasitic plant"
    },
    "habitat": {
      "th": "ป่าดิบชื้นภาคใต้ เช่น เขาสก",
      "en": "Humid forests of the south, such as Khao Sok"
    },
    "status": {
      "th": "หายาก บานเพียงไม่กี่วัน",
      "en": "Rare; blooms for only a few days"
    },
    "props": [
      {
        "th": "เป็นพืชเบียน ไม่มีราก ลำต้น หรือใบ ดำรงชีวิตอยู่บนเถาองุ่นป่า",
        "en": "A parasite with no roots, stem or leaves, living on a wild grape vine"
      },
      {
        "th": "ดอกมีขนาดใหญ่มาก กว้างกว่าครึ่งเมตร",
        "en": "Its flower is huge, more than half a metre across"
      },
      {
        "th": "ดอกส่งกลิ่นเหม็นคล้ายเนื้อเน่าเพื่อล่อแมลงวันให้มาช่วยผสมเกสร",
        "en": "The flower smells like rotting meat to attract flies that pollinate it"
      }
    ],
    "usage": [
      {
        "th": "ปลูกเองไม่ได้ เพราะต้องอาศัยเถาเจ้าบ้านในป่าเท่านั้น",
        "en": "It cannot be grown at home because it depends on its host vine in the forest"
      },
      {
        "th": "ไปชมได้ที่แหล่งธรรมชาติในช่วงที่ดอกบาน โดยมีเจ้าหน้าที่นำทาง",
        "en": "Visit it in the wild with a guide when it blooms"
      },
      {
        "th": "ดูแล้วถ่ายรูปเก็บความทรงจำ ไม่แตะต้องหรือเหยียบดอก",
        "en": "Look and take photos, but never touch or step on the flower"
      }
    ],
    "cautions": [
      {
        "th": "ดอกบานได้เพียงไม่กี่วันแล้วเน่า จึงพบเห็นได้ยากมาก",
        "en": "A flower lasts only a few days before it rots, so it is seldom seen"
      },
      {
        "th": "ห้ามเก็บดอกหรือตัดเถาเจ้าบ้านในป่า",
        "en": "Never pick the flower or cut its host vine"
      }
    ]
  },
  {
    "id": "vandacoerulea",
    "photo": "vandacoerulea.jpg",
    "emoji": "💙",
    "th": "ฟ้ามุ่ย",
    "en": "Blue Vanda",
    "sci": "Vanda coerulea",
    "author": "Griff. ex Lindl.",
    "family": "ORCHIDACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "กล้วยไม้สีฟ้า"
      },
      {
        "cls": "tag-end-green",
        "th": "ถูกเก็บจนหายาก"
      }
    ],
    "group": {
      "th": "ไม้ดอกหายาก",
      "en": "Rare flowering plant"
    },
    "highlight": {
      "th": "ดอกสีฟ้าอมม่วงลายตาข่าย",
      "en": "Blue-violet flowers with a net-like pattern"
    },
    "habitat": {
      "th": "ป่าเขาทางภาคเหนือของไทย",
      "en": "Hill forests of northern Thailand"
    },
    "status": {
      "th": "หายากมากในป่า ต้องอนุรักษ์",
      "en": "Very rare in the wild; needs protection"
    },
    "props": [
      {
        "th": "เป็นกล้วยไม้ป่าที่มีดอกสีฟ้า ซึ่งเป็นสีที่พบได้น้อยในกล้วยไม้",
        "en": "A wild orchid with blue flowers, a colour seldom seen in orchids"
      },
      {
        "th": "ดอกเป็นแผ่นกลมแบนลายตาข่ายสีเข้มบนพื้นสีฟ้าอ่อน",
        "en": "Flat round flowers with a dark net pattern on pale blue"
      },
      {
        "th": "เป็นพ่อแม่พันธุ์สำคัญในการผสมกล้วยไม้สีฟ้าอื่นๆ",
        "en": "An important parent for breeding other blue orchids"
      }
    ],
    "usage": [
      {
        "th": "ปลูกแบบแขวนกระเช้าไม้โปร่ง ให้รากรับอากาศ",
        "en": "Hang it in an open slatted basket so the roots get air"
      },
      {
        "th": "ต้องการแสงแดดค่อนข้างมากแต่ไม่ร้อนจัด และอากาศถ่ายเทดี",
        "en": "Needs fairly bright light, not scorching, and good airflow"
      },
      {
        "th": "รดน้ำสม่ำเสมอ แล้วปล่อยให้รากแห้งเร็วหลังรดน้ำ",
        "en": "Water regularly and let the roots dry quickly afterwards"
      }
    ],
    "cautions": [
      {
        "th": "ถูกเก็บจากป่าไปขายจนลดลงมาก ให้ซื้อเฉพาะต้นที่เพาะเลี้ยง",
        "en": "Overcollected from the wild; buy only nursery-grown plants"
      },
      {
        "th": "รากเปียกแฉะนานๆ ทำให้เน่า",
        "en": "Roots that stay wet for long will rot"
      }
    ]
  },
  {
    "id": "rhododendronarboreum",
    "photo": "rhododendronarboreum.jpg",
    "emoji": "🌺",
    "th": "กุหลาบพันปี",
    "en": "Tree Rhododendron",
    "sci": "Rhododendron arboreum",
    "author": "Sm.",
    "family": "ERICACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ไม้ดอกยอดดอย"
      },
      {
        "cls": "tag-end-green",
        "th": "ชอบอากาศเย็น"
      }
    ],
    "group": {
      "th": "ไม้ดอกหายาก",
      "en": "Rare flowering plant"
    },
    "highlight": {
      "th": "ดอกแดงสดเป็นช่อกลมบนยอดดอย",
      "en": "Bright red flowers in round clusters on high peaks"
    },
    "habitat": {
      "th": "ยอดดอยสูงทางภาคเหนือ เช่น ดอยอินทนนท์",
      "en": "High peaks in the north, such as Doi Inthanon"
    },
    "status": {
      "th": "พบน้อยในประเทศไทย",
      "en": "Uncommon in Thailand"
    },
    "props": [
      {
        "th": "เป็นไม้พุ่มถึงไม้ต้นที่ออกดอกสีแดงสดเป็นช่อกลมบนที่สูงอากาศเย็น",
        "en": "A shrub to small tree with bright red round flower clusters in cool highlands"
      },
      {
        "th": "ในประเทศไทยพบน้อยและอยู่ในพื้นที่ภูเขาสูงเท่านั้น",
        "en": "In Thailand it is uncommon and lives only on high mountains"
      },
      {
        "th": "ใบหนาเป็นมันและมีนวลสีขาวนวลหรือน้ำตาลอ่อนที่ด้านล่าง",
        "en": "Thick glossy leaves with a pale or tan coating underneath"
      }
    ],
    "usage": [
      {
        "th": "ต้องการอากาศเย็นตลอดปี จึงปลูกในที่ราบร้อนแทบไม่รอด",
        "en": "Needs cool air all year, so it rarely survives in hot lowlands"
      },
      {
        "th": "ชอบดินเป็นกรดอ่อน ร่วนซุย อุดมด้วยใบไม้ผุ",
        "en": "Likes slightly acidic, loose soil rich in leaf mould"
      },
      {
        "th": "ชมดอกได้ที่ยอดดอยในฤดูหนาว โดยเดินตามเส้นทางที่กำหนด",
        "en": "See the blooms on the peaks in the cool season, keeping to marked trails"
      }
    ],
    "cautions": [
      {
        "th": "ห้ามเด็ดดอกหรือขุดต้นจากป่าดอย",
        "en": "Never pick the flowers or dig up plants in highland forests"
      },
      {
        "th": "ถ้าดินแห้งนานหรืออากาศร้อน ต้นจะโทรมและตายได้",
        "en": "Long dry spells or heat make the plant decline and die"
      }
    ]
  },
  {
    "id": "bretschneidera",
    "photo": "bretschneidera.jpg",
    "emoji": "🌸",
    "th": "ชมพูภูคา",
    "en": "Chinese Bretschneidera",
    "sci": "Bretschneidera sinensis",
    "author": "Hemsl.",
    "family": "AKANIACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ช่อดอกสีชมพู"
      },
      {
        "cls": "tag-end-green",
        "th": "พบน้อยในไทย"
      }
    ],
    "group": {
      "th": "ไม้ดอกหายาก",
      "en": "Rare flowering plant"
    },
    "highlight": {
      "th": "ช่อดอกสีชมพูขนาดใหญ่",
      "en": "Large pink flower clusters"
    },
    "habitat": {
      "th": "ป่าดิบเขาดอยภูคา จังหวัดน่าน",
      "en": "Montane forest of Doi Phu Kha, Nan"
    },
    "status": {
      "th": "พบน้อยมากในประเทศไทย",
      "en": "Very rare in Thailand"
    },
    "props": [
      {
        "th": "เป็นไม้ยืนต้นที่ออกช่อดอกสีชมพูขนาดใหญ่สะดุดตา",
        "en": "A tree with striking large clusters of pink flowers"
      },
      {
        "th": "ในประเทศไทยพบน้อยมากบริเวณดอยภูคา จังหวัดน่าน",
        "en": "In Thailand it is found in very few places around Doi Phu Kha in Nan"
      },
      {
        "th": "ชื่อภูคามาจากชื่อพื้นที่ที่พบ ซึ่งเป็นป่าอนุรักษ์ที่สำคัญ",
        "en": "Its Thai name comes from Phu Kha, an important protected forest"
      }
    ],
    "usage": [
      {
        "th": "ชอบอากาศเย็นชื้นบนภูเขา ดินลึกร่วนซุย",
        "en": "Likes cool, humid mountain air and deep, loose soil"
      },
      {
        "th": "การขยายพันธุ์ทำได้ยาก ควรให้นักวิชาการและสวนพฤกษศาสตร์เป็นผู้ดูแล",
        "en": "It is hard to propagate, so leave it to botanists and botanical gardens"
      },
      {
        "th": "ไปเที่ยวชมในพื้นที่อนุรักษ์ด้วยความระมัดระวังและไม่รบกวนต้นไม้",
        "en": "Visit protected areas carefully and do not disturb the trees"
      }
    ],
    "cautions": [
      {
        "th": "ห้ามเก็บดอก ผล หรือเมล็ดจากป่า",
        "en": "Never take flowers, fruit or seeds from the forest"
      },
      {
        "th": "มีจำนวนต้นน้อย การถูกรบกวนเพียงเล็กน้อยก็ส่งผลมาก",
        "en": "With so few trees, even small disturbances matter a lot"
      }
    ]
  },
  {
    "id": "dalbergiacochinchinensis",
    "photo": "dalbergiacochinchinensis.jpg",
    "emoji": "🌳",
    "th": "พะยูง",
    "en": "Siamese Rosewood",
    "sci": "Dalbergia cochinchinensis",
    "author": "Pierre",
    "family": "FABACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ไม้เนื้อแข็งมีค่า"
      },
      {
        "cls": "tag-end-green",
        "th": "ใกล้สูญพันธุ์"
      }
    ],
    "group": {
      "th": "พืชป่าที่ต้องอนุรักษ์",
      "en": "Protected forest plant"
    },
    "highlight": {
      "th": "แก่นสีแดงม่วงเข้ม เนื้อไม้แข็งมาก",
      "en": "Deep purple-red heartwood, very hard"
    },
    "habitat": {
      "th": "ป่าเบญจพรรณและป่าเต็งรัง",
      "en": "Mixed deciduous and dry dipterocarp forests"
    },
    "status": {
      "th": "ใกล้สูญพันธุ์ ควบคุมการค้าระหว่างประเทศ",
      "en": "Threatened; international trade is controlled"
    },
    "props": [
      {
        "th": "เป็นไม้เนื้อแข็งที่แก่นสีแดงม่วงเข้ม เป็นที่ต้องการของตลาดเฟอร์นิเจอร์หรู",
        "en": "A hardwood with deep purple-red heartwood, prized for fine furniture"
      },
      {
        "th": "ถูกลักลอบตัดจำนวนมากจนเหลือน้อยในป่าธรรมชาติ",
        "en": "Illegal logging has left few in the wild"
      },
      {
        "th": "เป็นพืชตระกูลถั่ว ดอกเล็กสีขาวนวลออกเป็นช่อ",
        "en": "A legume tree with small creamy-white flowers in clusters"
      }
    ],
    "usage": [
      {
        "th": "ปลูกเป็นไม้ยืนต้นในที่โล่ง ชอบแดดเต็มวัน",
        "en": "Plant as a tree in an open spot with full sun"
      },
      {
        "th": "ชอบดินร่วนปนทรายที่ระบายน้ำดี ทนแล้งได้ดีเมื่อโตแล้ว",
        "en": "Likes sandy loam that drains well; drought-tolerant once grown"
      },
      {
        "th": "ปลูกและดูแลถูกต้องตามกฎหมาย โดยขอกล้าไม้จากหน่วยงานป่าไม้หรือเพาะชำที่ได้รับอนุญาต",
        "en": "Plant legally using seedlings from forestry agencies or licensed nurseries"
      }
    ],
    "cautions": [
      {
        "th": "การตัดหรือครอบครองไม้พะยูงโดยไม่ได้รับอนุญาตผิดกฎหมาย",
        "en": "Cutting or possessing rosewood without permission is illegal"
      },
      {
        "th": "ต้นอ่อนโตช้า ต้องใช้เวลานานหลายสิบปีกว่าจะได้ไม้ขนาดใหญ่",
        "en": "It grows slowly and takes decades to become a large tree"
      }
    ]
  },
  {
    "id": "aquilariacrassna",
    "photo": "aquilariacrassna.jpg",
    "emoji": "🪵",
    "th": "กฤษณา",
    "en": "Agarwood",
    "sci": "Aquilaria crassna",
    "author": "Pierre ex Lecomte",
    "family": "THYMELAEACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "ไม้หอมล้ำค่า"
      },
      {
        "cls": "tag-end-green",
        "th": "ใกล้สูญพันธุ์"
      }
    ],
    "group": {
      "th": "พืชป่าที่ต้องอนุรักษ์",
      "en": "Protected forest plant"
    },
    "highlight": {
      "th": "แก่นไม้ที่มียางหอมเรียกว่าไม้กฤษณา",
      "en": "Fragrant resinous heartwood called agarwood"
    },
    "habitat": {
      "th": "ป่าดิบชื้นและป่าดิบแล้ง",
      "en": "Moist and dry evergreen forests"
    },
    "status": {
      "th": "หายากในป่า ควบคุมการค้าระหว่างประเทศ",
      "en": "Rare in the wild; international trade is controlled"
    },
    "props": [
      {
        "th": "เมื่อต้นไม้ได้รับบาดแผลหรือติดเชื้อ จะสร้างยางหอมสะสมในเนื้อไม้",
        "en": "When wounded or infected, the tree makes fragrant resin inside its wood"
      },
      {
        "th": "ไม้ที่มียางหอมนำไปทำน้ำหอม ธูป และของใช้ล้ำค่า",
        "en": "The resinous wood is used for perfume, incense and precious items"
      },
      {
        "th": "ความต้องการสูงทำให้ต้นกฤษณาในป่าถูกตัดจนเหลือน้อยมาก",
        "en": "High demand has cut wild trees down to very few"
      }
    ],
    "usage": [
      {
        "th": "ปัจจุบันมีการปลูกเป็นพืชเศรษฐกิจในสวนอย่างถูกกฎหมาย ช่วยลดการตัดไม้ในป่า",
        "en": "Legal plantations now grow it as a crop, easing pressure on wild trees"
      },
      {
        "th": "ชอบดินร่วนชุ่มชื้น แสงแดดรำไรเมื่อต้นยังเล็ก",
        "en": "Likes moist loamy soil and light shade while young"
      },
      {
        "th": "เริ่มจากกล้าไม้ที่เพาะชำถูกต้อง และดูแลรดน้ำให้สม่ำเสมอ",
        "en": "Start with properly raised seedlings and water regularly"
      }
    ],
    "cautions": [
      {
        "th": "การเก็บหรือตัดต้นกฤษณาจากป่าผิดกฎหมาย",
        "en": "Taking or cutting wild agarwood trees is illegal"
      },
      {
        "th": "ห้ามเจาะหรือทำร้ายต้นเพื่อหวังให้เกิดยางหอมเอง ควรให้ผู้เชี่ยวชาญดูแล",
        "en": "Do not wound trees yourself hoping for resin; leave it to experts"
      }
    ]
  },
  {
    "id": "nepenthes",
    "photo": "nepenthes.jpg",
    "emoji": "🫖",
    "th": "หม้อข้าวหม้อแกงลิง",
    "en": "Pitcher Plant",
    "sci": "Nepenthes spp.",
    "author": "",
    "family": "NEPENTHACEAE",
    "tags": [
      {
        "cls": "tag-end-violet",
        "th": "พืชกินแมลง"
      },
      {
        "cls": "tag-end-green",
        "th": "บางชนิดหายาก"
      }
    ],
    "group": {
      "th": "พืชป่าที่ต้องอนุรักษ์",
      "en": "Protected forest plant"
    },
    "highlight": {
      "th": "กับดักรูปหม้อที่ปลายใบ",
      "en": "Pitcher-shaped traps at the leaf tips"
    },
    "habitat": {
      "th": "พื้นที่ชุ่มน้ำ พรุ และเขาที่ชื้นแสงแดดจัด",
      "en": "Sunny wet places: peat swamps and damp hills"
    },
    "status": {
      "th": "ไทยมีหลายชนิด บางชนิดหายากและต้องอนุรักษ์",
      "en": "Thailand has several species; some are rare and protected"
    },
    "props": [
      {
        "th": "เป็นพืชกินแมลง มีกับดักรูปหม้อที่ปลายเส้นใบ",
        "en": "A carnivorous plant with pitcher-shaped traps at the leaf tips"
      },
      {
        "th": "ในหม้อมีน้ำย่อยที่ช่วยย่อยแมลงเพื่อเป็นอาหารเสริม",
        "en": "The pitcher holds digestive fluid that breaks down insects as extra food"
      },
      {
        "th": "ฝาหม้อช่วยกันฝนไม่ให้ไหลลงไปเจือจางน้ำย่อย",
        "en": "The lid keeps rain from diluting the fluid"
      }
    ],
    "usage": [
      {
        "th": "ปลูกได้ในกระถางโปร่ง ใช้วัสดุที่ไม่มีปุ๋ย เช่น สแฟกนัมมอสหรือขุยมะพร้าวล้าง",
        "en": "Grow in an open pot with fertiliser-free mix such as sphagnum moss or rinsed coir"
      },
      {
        "th": "ชอบแดดอ่อนถึงแดดปานกลางและอากาศชื้น",
        "en": "Likes gentle to moderate sun and humid air"
      },
      {
        "th": "ใช้น้ำสะอาด เช่น น้ำฝน รดให้ดินชื้นเสมอ",
        "en": "Use clean water such as rainwater and keep the mix damp"
      }
    ],
    "cautions": [
      {
        "th": "ห้ามใส่ปุ๋ยหรือยาเคมีลงในหม้อหรือวัสดุปลูก",
        "en": "Never put fertiliser or chemicals in the pitchers or the mix"
      },
      {
        "th": "ห้ามขุดต้นจากพรุหรือป่ามาปลูก เพราะแหล่งที่อยู่ลดลงอยู่แล้ว",
        "en": "Do not dig plants from swamps or forests; their habitats are already shrinking"
      }
    ]
  }
];
