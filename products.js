const products = [
    {
        id: 0,
        name: "Apple iPhone 16 (128 GB) - Pink",
        price: "144999",
        features: `
            128 GB ROM |
            15.49 cm (6.1 inch) Super Retina XDR Display |
            48MP + 12MP | 12MP Front Camera |
            A18 Chip, 6 Core Processor
        `,
        specs: `
            In The Box: Handset, USB C Charge Cable (1m), Documentation |
            Model Number: MYEA3HN |
            Model Name: iPhone 16 |
            Color: Pink |
            Browse Type: Smartphones |
            SIM Type: Dual Sim (Nano + eSIM) |
            Hybrid Sim Slot: No |
            Touchscreen: Yes |
            OTG Compatible: No |
            Sound Enhancements: Built-in Stereo Speaker
        `,
        image: "https://m.media-amazon.com/images/I/61DjMd76QnL._SX679_.jpg"
    },
    {
        id: 1,
        name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray)",
        price: "121999",
        features: `
            Storage: 256 GB |
            Display: 6.8 inch Quad HD+ |
            Camera: 200 MP + 50 MP + 12 MP + 10 MP |
            Battery: 5000 mAh |
            Processor: Snapdragon 8 Gen 3
        `,
        specs: `
            In The Box: Handset, Data Cable (Type C-to-C), Sim Ejector Pin, S-Pen |
            Model Number: SM-S928BZTCINS |
            Model Name: Galaxy S24 Ultra 5G |
            Color: Titanium Gray |
            Browse Type: Smartphones |
            SIM Type: Dual Sim |
            Hybrid Sim Slot: No |
            Touchscreen: Yes |
            OTG Compatible: Yes |
            Quick Charging: Yes
        `,
        image: "https://m.media-amazon.com/images/I/81vxWpPpgNL._SX679_.jpg"
    },
    {
        id: 2,
        name: "OPPO A3 5G (Nebula Red, 128GB)",
        price: "15999",
        features: `
            Storage: 128 GB (Expandable up to 2 TB) |
            Display: 6.7 inch Full HD+ |
            Camera: 64 MP + 8 MP + 2 MP |
            Front Camera: 32 MP
        `,
        specs: `
            In The Box: Handset, Charger, USB Data Cable, Sim Ejector Tool, Quick Guide, Protective Case |
            Model Number: CPH2693 |
            Model Name: A3 5G |
            Color: Ocean Blue |
            Browse Type: Smartphones |
            SIM Type: Dual Sim |
            Hybrid Sim Slot: Yes |
            Touchscreen: Yes |
            OTG Compatible: Yes |
            Quick Charging: Yes |
            Sound Enhancements: One 1115 Ultra Linear Speaker, OReality Audio, Hi Res (Wired) Audio Certification |
            SAR Value: Head: 1.05 W/kg, Body: 0.78 W/kg
        `,
        image: "https://m.media-amazon.com/images/I/81Xl10tx7hL._SX679_.jpg"
    },
    {
        id: 3,
        name: "IQOO Z9s 5G (Titanium Matte, 128 GB)",
        price: "22799",
        features: `
            Storage: 128 GB |
            Display: 6.77 inch |
            Camera: 50 MP |
            Battery: 5500 mAh
        `,
        specs: `
            In The Box: Cell phone, Charger, USB cable, Eject tool, Quick start guide, Warranty card, Phone case |
            Model Number: I2403 |
            Model Name: Z9s 5G |
            Color: Titanium Matte |
            Browse Type: Smartphones |
            SIM Type: Dual Sim |
            Hybrid Sim Slot: Yes |
            Touchscreen: Yes |
            OTG Compatible: Yes |
            Additional Content: N/A
        `,
        image: "https://m.media-amazon.com/images/I/61BxKJrnbdL._SX679_.jpg"
    },
    {
        id: 4,
        name: "Vivo T3x 5G (Crimson Bliss, 128 GB)",
        price: "11499",
        features: `
            Storage: 128 GB (Expandable up to 1 TB) |
            Display: 6.72 inch Full HD+ |
            Camera: 50 MP + 2 MP |
            Front Camera: 8 MP |
            Battery: 6000 mAh
        `,
        specs: `
            In The Box: Handset, Quick Start Guide, USB Cable, Charger, Eject Tool, Phone Case, Protective Film (Applied), Warranty Card |
            Model Number: V2338 |
            Model Name: T3x 5G |
            Color: Crimson Bliss |
            Browse Type: Smartphones |
            SIM Type: Dual Sim |
            Hybrid Sim Slot: Yes |
            Touchscreen: Yes |
            OTG Compatible: Yes
        `,
        image: "https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1713362564/Croma%20Assets/Communication/Mobiles/Images/306355_0_dj6pwk.png?tr=w-640"
    },
    {
        id: 5,
        name: "OnePlus 11R 5G (Galactic Silver, 256 GB)",
        price: "37999",
        features: `
            Storage: 256 GB |
            Display: 6.7 inch |
            Camera: 50 MP |
            Front Camera: 16 MP |
            Battery: 5000 mAh
        `,
        specs: `
            In The Box: Phone, Data cable, SIM ejector tool, Protective case, Quick Guide |
            Model Number: CPH2487 |
            Model Name: 11R 5G |
            Color: Sonic Black |
            Browse Type: Smartphones |
            SIM Type: Dual Sim |
            Hybrid Sim Slot: No |
            Touchscreen: Yes |
            OTG Compatible: Yes
        `,
        image: "https://m.media-amazon.com/images/I/71qjUzUt+ML._SX679_.jpg"
    },
    {
        id: 6,
        name: "Apple MacBook Air 13″",
        price: "114999",
        features: `
            Chip: M3 |
            Display: 34.46 cm (13.6″) Liquid Retina |
            Memory: 8GB Unified |
            Storage: 256GB SSD
        `,
        specs: `
            Sales Package: MacBook Air, 30W USB-C Power Adapter, USB-C to MagSafe 3 Cable |
            Model Number: MLXW3HN/A |
            Part Number: MLXW3HN/A |
            Model Name: MacBook Air |
            Series: MacBook AIR |
            Color: Space Grey |
            Type: Thin and Light Laptop |
            Suitable For: Processing & Multitasking |
            Battery Backup: Upto 18 Hours |
            Power Supply: 30 W USB-C Power Adapter |
            MS Office Provided: No |
            Processor Brand: Apple |
            Processor Name: M2 |
            SSD: Yes |
            SSD Capacity: 256 GB |
            RAM: 8 GB |
            RAM Type: Unified Memory |
            Processor Variant: Apple M2 Chip |
            Number of Cores: 8 |
            Storage Type: SSD
        `,
        image: "https://m.media-amazon.com/images/I/71YG+VrvrTL._SX679_.jpg"
    },
    {
        id: 7,
        name: "HP Laptop 15s",
        price: "27999",
        features: `
            Processor: 12th Gen Intel Core i3 |
            Display: 15.6-inch (39.6 cm) |
            Memory: 8GB DDR4 |
            Storage: 512GB SSD
        `,
        specs: `
            Processor Brand: Intel |
            Processor Name: Core i5 |
            Processor Generation: 12th Gen |
            SSD: Yes |
            SSD Capacity: 512 GB |
            RAM: 8 GB |
            RAM Type: DDR4 |
            Processor Variant: 1235U |
            Clock Speed: 3.30GHz Upto 4.40GHz |
            Expandable Memory: 16 GB |
            Cache: 12 MB |
            Graphic Processor: Intel Integrated Integrated |
            Number of Cores: 10 |
            Storage Type: SSD
        `,
        image: "https://m.media-amazon.com/images/I/71mruAvDR7L._SX679_.jpg"
    },
    {
        id: 8,
        name: "Dell 15 Thin & Light Laptop",
        price: "34999",
        features: `
            Processor: Intel Core i5-1235U |
            Memory: 16GB DDR4 |
            Storage: 512GB SSD |
                        Display: 15 Inch (38cm) FHD
    `,
    specs: `
        Brand: Dell |
        Model Name: Vostro |
        Screen Size: 15.6 Inches |
        Colour: Black |
        Hard Disk Size: 512 GB |
        CPU Model: Core i5 |
        RAM Memory Installed Size: 16 GB |
        Operating System: Windows 11 Home |
        Special Feature: Fingerprint Reader, Backlit Keyboard |
        Graphics Card Description: Integrated
    `,
    image: "https://m.media-amazon.com/images/I/61+4uIceaAL._SX679_.jpg"
},
{
    id: 9,
    name: "Acer Aspire 3 Laptop",
    price: "₹29999",
    features: `
        Processor: Intel Core Celeron N4500 |
        Memory: 8GB LPDDR4X SDRAM |
        Storage: 256GB SSD |
        Display: 15.6" HD
    `,
    specs: `
        Sales Package: Laptop, Power Adaptor, User Guide, Warranty Documents |
        Model Number: A324-51 |
        Part Number: UN.343SI.001 |
        Model Name: A324-51 |
        Series: Aspire 3 |
        Color: Steel Gray |
        Type: Thin and Light Laptop |
        Suitable For: Everyday Use |
        Power Supply: 65 W |
        Battery Cell: 2 cell |
        MS Office Provided: No
    `,
    image: "https://m.media-amazon.com/images/I/61qlqvTsocL._SX522_.jpg"
},
{
    id: 10,
    name: "ASUS Vivobook 15",
    price: "49999",
    features: `
        Processor: Intel Core i5-12500H 12th Gen |
        Memory: 16GB RAM |
        Storage: 512GB |
        Display: 15.6" FHD
    `,
    specs: `
        Sales Package: Laptop, Power Adaptor, User Guide, Warranty Documents |  
        Series: Vivobook 15 |
        Color: Quiet Blue |
        Type: Thin and Light Laptop |
        Suitable For: Processing & Multitasking |
        Battery Cell: 3 Cell |
        MS Office Provided: Yes |
        Processor Brand: Intel |
        Processor Name: Core i5 |
        Processor Generation: 12th Gen |
        SSD: Yes |
        SSD Capacity: 512 GB |
        RAM: 16 GB |
        RAM Type: DDR4 |
        Processor Variant: 1235U |
        Clock Speed: Upto 4.4 GHz |
        Cache: 12 MB |
        Graphic Processor: Intel Integrated |
        Number of Cores: 10 |
        Storage Type: SSD
    `,
    image: "https://m.media-amazon.com/images/I/717T8n-UuML._SX522_.jpg"
},
{
    id: 11,
    name: "Lenovo LOQ 2024",
    price: "59999",
    features: `
        Processor: Intel Core i5-13450HX |
        Display: 15.6" 144Hz FHD IPS |
        Memory: 16GB |
        Storage: 512GB SSD
    `,
    specs: `
        Sales Package: Laptop, Power Adaptor, User Guide, Warranty Documents |
        Model Number: LOQ 15IRX9D2 |
        Color: Luna Grey |
        Type: Gaming Laptop |
        Suitable For: Gaming |
        Power Supply: 170W Slim Tip (3-Pin) |
        MS Office Provided: Yes |
        Processor Brand: Intel |
        Processor Name: Core i5 |
        Processor Generation: 13th Gen |
        SSD: Yes |
        SSD Capacity: 512 GB |
        RAM: 16 GB |
        RAM Type: DDR5 |
        Chipset: Intel HM770 Chipset |
        Clock Speed: Base Frequency 2.4 GHz, Max Turbo Boost at 4.6 GHz |
        RPM: 2242 |
        Graphic Processor: NVIDIA GeForce RTX 3050 |
        Number of Cores: 10 |
        Storage Type: SSD
    `,
    image: "https://m.media-amazon.com/images/I/815ZvsHky7L._SX522_.jpg"
},
{
    id: 12 ,
    name: "Iphone 16 Pro Max" ,
    price: "149999" ,
    features: "256 GB ROM | 17.53 cm (6.9 inch) Super Retina XDR Display | 48MP + 48MP + 12MP | 12MP Front Camera | A18 Pro Chip" ,
    specs: "In The Box: Handset, USB C Charge Cable (1m), Documentation | Model Number: MYWW3HN/A | Model Name: iPhone 16 Pro Max | Color: White Titanium | Browse Type: Smartphones | SIM Type: Dual Sim(Nano + eSIM) | Hybrid Sim Slot: No | Touchscreen: Yes | OTG Compatible: No | Sound Enhancements: Built-in Stereo Speaker" ,
    image: "https://www.reliancedigital.in/medias/Apple-iPhone-16-Pro-494423056-i-1-1200Wx1200H?context=bWFzdGVyfGltYWdlc3wyMDQwNjR8aW1hZ2UvanBlZ3xpbWFnZXMvaDE3L2hjYy8xMDE5NTgwMjY1MjcwMi5qcGd8NzZiYzRiMjQ0MTA4YzcyYzA5ODdiYTkxNzM5NWY3NGEyZjI2YmI4YjJjNzcwZDZjYjA1NzAyYWQ3NTBiNjExYQ",
},
{
    id: 13 ,
    name: "Whirlpool 184 L 2 Star" , 
    price: "21999" ,
    features: "185 L: Good for couples and small families | Linear Compressor | 2 Star: For Energy savings up to 20% | Direct Cool: Economical, consumes less electricity, requires manual defrosting | Base Stand with Drawer: For storing items that don't need cooling (Onion, Potato etc.)" , 
    specs: "In The Box: 1 Refrigerator Unit, Customer Manual, Warranty Card | Type: Single Door | Refrigerator Type: Top Mount | Defrosting Type: Direct Cool | Compressor Type: Linear Compressor | Capacity: 185 L | Number of Doors: 1 | Star Rating: 2 | Coolpad: Yes | Toughened Glass: Yes | Built-in Stabilizer: Yes",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ0oaNt2tBZlnIcBNiuJqm_dJwv53x-xnDddG7ylM7QM8_zYJ9MpWEwjpuRcU5uZ1Tun2eSzjm7yeBeKGzxIlUx6Y1UuKu4",
},
{
    id: 14 ,
    name: "SONY WH-CH720N" ,
    price: "6499" ,
    features: "With Mic: Yes | Connector type: 3.5 mm | Bluetooth version: 5.2 | Battery life: 50 hrs | Sony's lightest Wireless Noise-canceling headband | Multi-Point Connection to pair two Bluetooth devices simultaneously" , 
    specs: "Model ID: WH-CH720 | Color: Black | Headphone Type: On the Ear | Inline Remote: Yes | Sales Package: 1 Headphone, USB Type-C Charging Cable, 3.5 mm Audio Cable, Operating Instruction, Instruction Manual | Connectivity: Bluetooth | Headphone Design: Foldable Over the Head | Compatible Devices: Audio Player, Laptop, Mobile, Tablet" , 
    image: "https://m.media-amazon.com/images/I/51rpbVmi9XL._SX522_.jpg",
},
{
    id: 15 ,
    name: "Redmi Smart Fire TV" ,
    price: "10999" ,
    features: "Supported Apps: Netflix, Prime Video, Disney+Hotstar, Youtube | Operating System: FireTv OS 7 | Resolution: HD Ready 1366 x 768 Pixels | Sound Output: 20 W | Refresh Rate: 60 Hz" , 
    specs: "In The Box: 1 TV, Remote, User Manual, 2 Stands, Battery, 4 Screws | Model Name: L32MA-FVIN | Display Size: 80 cm (32 inch) | Screen Type: LED | HD Technology & Resolution: HD Ready, 1366 x 768 | Smart TV: Yes | HDMI: 2 | USB: 2 | Built In Wi-Fi: Yes | Launch Year: 2024 | Wall Mount Included: Yes" , 
    image: "https://i03.appmifile.com/956_item_in/05/07/2024/4bc4329ea90cce277a46003e7dce6ff8!600x600!85.png",
},
{
    id: 16 , 
    name: "Sony Dolby Audio Soundbar" ,
    price: "20999" ,
    features: "Power Output(RMS): 400 W | Power Source: AC Adapter | Bluetooth Version: 5 | Wireless range: 10 m | Wireless music streaming via Bluetooth | 5.1 channels of real surround sound with Dolby Digital | Rear speakers and an external subwoofer for dynamic cinematic sound" , 
    specs: "Sales Package: 1 Soundbar, Subwoofer, 2 Satellite Speaker, 1 Remote Control, Audio Cable, 2 Batteries AAA, User Manual, Set-up Guide, Warranty Card | Model Number: HT-S20R | Type: Soundbar | Bluetooth: Yes | Configuration: 5.1 | Power Source: AC Adapter | Power Output (RMS): 400 W | Color: Black, Grey | Wall Mountable Satellite: Yes" , 
    image: "https://m.media-amazon.com/images/I/31P5MqaytiL._SX300_SY300_QL70_FMwebp_.jpg",
},
{
    id: 17 , 
    name: "Ninja Pro Max Plus" ,
    price: "1499" ,
    features: "1.83 inch Large Color LCD Full Touch Screen with 2.5D Curved Glass | Ultra Thin 9.8mm and IP68 Water Resistance | Smart Health Tracking: SpO2, Heart Rate, Sleep Monitoring | 100+ Cloud Faces | Battery Runtime: Upto 8 days" ,
    specs: "Sales Package: 1 Smartwatch, 1 Charging Cable, 1 Manual | Model Number: BSW026 | Dial Color: Olive | Dial Shape: Square | Strap Color: Green | Strap Material: Silicone | Size: Free Size | Touchscreen: Yes | Water Resistant: Yes | Usage: Fitness & Outdoor | Ideal For: Men & Women | Compatible OS: Android & iOS | Battery Life: Upto 8 days" ,
    image: "https://m.media-amazon.com/images/I/61fTfbdaszL._SL1500_.jpg"
}
];