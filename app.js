/* Chọn Đúng Máy EAUT — Pure Vanilla JS (chạy trực tiếp bằng cách mở index.html hoặc host tĩnh) */
(function () {
  'use strict'

  /* ================= 1. DỮ LIỆU 6 HỒ SƠ & 35 NGÀNH HỌC EAUT ================= */
  const PROFILES = [
    {
      id: 'ky-thuat',
      displayTitle: 'KỸ THUẬT',
      topColor: '#082C66',
      floorColor: '#C5D1E0',
      laptopVariant: 'thick-vents',
      angles: {
        front: 'assets/laptops/ky-thuat-front.webp',
        left: 'assets/laptops/ky-thuat-left.webp',
        right: 'assets/laptops/ky-thuat-right.webp',
        ports: 'assets/laptops/ky-thuat-ports.webp',
      },
    },
    {
      id: 'lap-trinh',
      displayTitle: 'LẬP TRÌNH',
      topColor: '#1E1B4B',
      floorColor: '#C8CAE0',
      laptopVariant: 'code-screen',
      angles: {
        front: 'assets/laptops/lap-trinh-front.webp',
        left: 'assets/laptops/lap-trinh-left.webp',
        right: 'assets/laptops/lap-trinh-right.webp',
        ports: 'assets/laptops/lap-trinh-ports.webp',
      },
    },
    {
      id: 'do-hoa',
      displayTitle: 'ĐỒ HỌA',
      topColor: '#4A1120',
      floorColor: '#D2C2C6',
      laptopVariant: 'color-bands',
      angles: {
        front: 'assets/laptops/do-hoa-front.webp',
        left: 'assets/laptops/do-hoa-left.webp',
        right: 'assets/laptops/do-hoa-right.webp',
        ports: 'assets/laptops/do-hoa-ports.webp',
      },
    },
    {
      id: 'kien-truc',
      displayTitle: 'KIẾN TRÚC',
      topColor: '#382318',
      floorColor: '#D5C9C0',
      laptopVariant: 'blueprint-screen',
      angles: {
        front: 'assets/laptops/kien-truc-front.webp',
        left: 'assets/laptops/kien-truc-left.webp',
        right: 'assets/laptops/kien-truc-right.webp',
        ports: 'assets/laptops/kien-truc-ports.webp',
      },
    },
    {
      id: 'kinh-te',
      displayTitle: 'KINH TẾ',
      topColor: '#0B3B2E',
      floorColor: '#C4D7D0',
      laptopVariant: 'slim-light',
      angles: {
        front: 'assets/laptops/kinh-te-front.webp',
        left: 'assets/laptops/kinh-te-left.webp',
        right: 'assets/laptops/kinh-te-right.webp',
        ports: 'assets/laptops/kinh-te-ports.webp',
      },
    },
    {
      id: 'suc-khoe',
      displayTitle: 'SỨC KHỎE',
      topColor: '#0E3A47',
      floorColor: '#C4D6DC',
      laptopVariant: 'slim-chart',
      angles: {
        front: 'assets/laptops/suc-khoe-front.webp',
        left: 'assets/laptops/suc-khoe-left.webp',
        right: 'assets/laptops/suc-khoe-right.webp',
        ports: 'assets/laptops/suc-khoe-ports.webp',
      },
    },
  ]

  const MAJORS = [
    { name: 'Công nghệ thông tin', block: 'Kỹ thuật', profileId: 'lap-trinh' },
    { name: 'Thiết kế đồ họa số', block: 'Kỹ thuật', profileId: 'do-hoa' },
    { name: 'Trí tuệ nhân tạo ứng dụng', block: 'Kỹ thuật', profileId: 'lap-trinh' },
    { name: 'Công nghệ chế tạo máy', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Cơ điện tử', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Công nghệ kỹ thuật ô tô', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Công nghệ kỹ thuật nhiệt (Nhiệt – Điện lạnh)', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Điện lạnh và điều hòa không khí', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Công nghệ kỹ thuật môi trường (Công nghệ nước)', block: 'Kỹ thuật', profileId: 'suc-khoe' },
    { name: 'Công nghệ thực phẩm', block: 'Kỹ thuật', profileId: 'suc-khoe' },
    { name: 'Kỹ thuật xây dựng', block: 'Kỹ thuật', profileId: 'kien-truc' },
    { name: 'Kiến trúc', block: 'Kỹ thuật', profileId: 'kien-truc' },
    { name: 'Kiến trúc nội thất', block: 'Kỹ thuật', profileId: 'kien-truc' },
    { name: 'Công nghệ kỹ thuật điều khiển và tự động hóa', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Công nghệ kỹ thuật điện – điện tử', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Công nghệ kỹ thuật bán dẫn', block: 'Kỹ thuật', profileId: 'ky-thuat' },
    { name: 'Quản trị kinh doanh', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Quản trị kinh doanh thời trang', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Quản trị nhân lực', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Logistics và quản lý chuỗi cung ứng', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Marketing', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Marketing số và công nghệ Marketing', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Tài chính – Ngân hàng', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Kế toán', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Kế toán định hướng ACCA', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Công nghệ tài chính', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Luật', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Ngôn ngữ Anh', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Ngôn ngữ Hàn Quốc', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Ngôn ngữ Trung Quốc', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Ngôn ngữ Nhật', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Quản trị khách sạn', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Quản trị dịch vụ du lịch và lữ hành', block: 'Kinh tế – Xã hội – Ngôn ngữ', profileId: 'kinh-te' },
    { name: 'Dược học', block: 'Sức khỏe', profileId: 'suc-khoe' },
    { name: 'Điều dưỡng', block: 'Sức khỏe', profileId: 'suc-khoe' },
  ]

  /* ================= 2. DỮ LIỆU TƯ VẤN 18 MỨC GIÁ & 54 DÒNG MÁY ================= */
  const ADVICE = {
    'ky-thuat': {
      headline: 'Windows x86 · chip dòng H · ưu tiên 2 khe RAM nâng lên 32GB',
      software: ['AutoCAD', 'SolidWorks', 'MATLAB', 'TIA Portal', 'Proteus'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'Máy đã qua sử dụng nên cần tự soi pin, màn hình và chọn nơi bảo hành uy tín.',
          specs: {
            cpu: 'i7-10750H / i7-11800H (cũ)',
            ram: '16GB · 2 khe → 32GB',
            gpu: 'Quadro T1000 / T2000 4GB',
            storage: 'SSD 512GB NVMe',
            screen: '15.6" FHD IPS',
            weightCommute: '~2.2–2.4 kg · Chọn balo dày',
            weightDesk: '~2.4–2.5 kg · Tản nhiệt lớn',
          },
          models: [
            {
              name: 'Dell Precision 7550 (cũ)',
              why: 'Nhiều khe RAM rời nâng 32GB dễ dàng, khung dày chịu tải CAD/PLC nhiều giờ.',
            },
            {
              name: 'ThinkPad P15 / P53 (cũ)',
              why: 'Có sẵn USB-A, LAN RJ45 và bàn phím chắc bền khi cắm nạp vi điều khiển, PLC.',
            },
            {
              name: 'HP ZBook Fury 15 (cũ)',
              why: 'Mở nắp đáy nâng RAM/SSD nhanh gọn, hệ thống quạt khỏe cho đồ án năm 3–4.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'Nặng ~2.3kg kèm sạc; lên năm 3 đồ án nặng nên cắm thêm 1 thanh RAM lên 32GB.',
          specs: {
            cpu: 'i5-13450HX / R7-7435HS',
            ram: '16GB DDR5 · 2 khe → 32GB',
            gpu: 'RTX 3050 / 4050 6GB',
            storage: 'SSD 512GB (còn khe M.2)',
            screen: '15.6" FHD IPS 144Hz',
            weightCommute: '~2.2–2.3 kg · Pin 3.5–5h',
            weightDesk: '~2.3–2.4 kg · Màn 15.6–16"',
          },
          models: [
            {
              name: 'Lenovo LOQ 15',
              why: 'Kiểu dáng lịch sự không hầm hố, tản nhiệt 2 quạt mát, nâng 32GB RAM thuận tiện.',
            },
            {
              name: 'HP Victus 15 / 16',
              why: 'Thiết kế trung tính dễ mang vào xưởng/nhà máy, cấu hình chip H ổn định.',
            },
            {
              name: 'ASUS TUF Gaming A15',
              why: 'Đủ cổng USB-A/LAN/HDMI, chạy mượt SolidWorks, AutoCAD và mô phỏng dài giờ.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Chi phí đầu tư ban đầu cao, máy và củ sạc công suất lớn khá nặng khi di chuyển.',
          specs: {
            cpu: 'i7-13650HX / R7-8845HS',
            ram: '32GB DDR5 sẵn',
            gpu: 'RTX 4050 / 4060 8GB',
            storage: 'SSD 1TB NVMe',
            screen: '16" 2.5K 100% sRGB',
            weightCommute: '~2.1–2.3 kg · Sạc gọn PD',
            weightDesk: '~2.3–2.5 kg · Tản nhiệt kép',
          },
          models: [
            {
              name: 'Lenovo Legion 5 / Slim 5',
              why: 'Chạy cụm lắp ráp SolidWorks + máy ảo TIA Portal liên tục không giảm xung.',
            },
            {
              name: 'Dell Precision 7560 / ThinkPad P16v',
              why: 'Driver tối ưu độ ổn định cho phần mềm CAD công nghiệp, bền nhiều năm.',
            },
            {
              name: 'ASUS ROG Zephyrus / Strix',
              why: 'CPU/GPU mạnh, màn sắc nét, dùng tốt từ năm 1 tới khi đi làm kỹ sư.',
            },
          ],
        },
      ],
    },

    'lap-trinh': {
      headline: 'Ưu tiên RAM 16–32GB · CPU đa nhân · bàn phím êm & pin tốt',
      software: ['VS Code', 'Git', 'Docker', 'SQL Server', 'Android Studio'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'Không có GPU rời cho AI cục bộ; mua máy doanh nhân cũ cần kiểm tra kỹ độ chai pin.',
          specs: {
            cpu: 'R5-7530U / i5 gen 11–12',
            ram: '16GB (tránh 8GB hàn)',
            gpu: 'iGPU tích hợp · Mát pin',
            storage: 'SSD 512GB NVMe',
            screen: '14" FHD IPS chống chói',
            weightCommute: '1.3–1.5 kg · Pin 6–8h',
            weightDesk: '1.5–1.7 kg · Dễ cắm màn rời',
          },
          models: [
            {
              name: 'ThinkPad T14 Gen 2/3 (cũ)',
              why: 'Bàn phím chuẩn lập trình, chạy Linux/WSL2 mượt, có khe nâng thêm RAM.',
            },
            {
              name: 'Dell Latitude 5420 / 5430 (cũ)',
              why: 'Dễ nâng lên 32GB khi vào năm 3 chạy Docker và Android Studio, bền bỉ.',
            },
            {
              name: 'Lenovo IdeaPad Slim 3 / 5 (16GB)',
              why: 'Đủ 16GB RAM + SSD 512GB mới tinh có bảo hành chính hãng 2 năm.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'Một số Ultrabook dùng RAM LPDDR5 hàn sẵn nên cần chọn đúng dung lượng ngay từ đầu.',
          specs: {
            cpu: 'R7-7735HS–8845HS / i5-13500H',
            ram: '16GB–32GB LPDDR5 / DDR5',
            gpu: 'Radeon 780M (hoặc RTX 3050)',
            storage: 'SSD 512GB–1TB',
            screen: '14"–15.6" 16:10 FHD+',
            weightCommute: '1.35–1.6 kg · Pin 7–9h',
            weightDesk: '1.6–2.1 kg · Hiệu năng cao',
          },
          models: [
            {
              name: 'Lenovo IdeaPad Pro 5 14 / 16',
              why: 'Chip dòng HS mạnh mà vẫn gọn ~1.46kg, pin tốt mang lên giảng đường thoải mái.',
            },
            {
              name: 'ASUS Vivobook S 14 / 15 OLED',
              why: 'Tỷ lệ màn hình rộng, CPU đa nhân biên dịch nhanh, sạc Type-C gọn.',
            },
            {
              name: 'Lenovo LOQ 15 (RTX 3050/4050)',
              why: 'Có GPU NVIDIA hỗ trợ CUDA chạy mô hình AI cục bộ và nâng 32GB RAM dễ.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Chi phí cao hơn mức trung bình; nếu chọn MacBook cần lưu ý môn .NET/SQL Server.',
          specs: {
            cpu: 'Core Ultra 7 / R7-8845HS / M3',
            ram: '24GB–32GB sẵn',
            gpu: 'iGPU cao cấp / RTX 4050 6G',
            storage: 'SSD 512GB–1TB',
            screen: '14"–16" 2.5K 120Hz',
            weightCommute: '1.25–1.55 kg · Pin 10h+',
            weightDesk: '1.8–2.2 kg · RTX CUDA',
          },
          models: [
            {
              name: 'MacBook Air M2 / M3 (16–24GB)',
              why: 'Môi trường lập trình Web, Mobile, Python cực mượt, yên tĩnh tuyệt đối.',
            },
            {
              name: 'ThinkPad T14 / X1 Carbon (32GB)',
              why: 'Bền, nhẹ, bàn phím đỉnh cao, chạy Windows + WSL2 hoặc Linux không vướng gì.',
            },
            {
              name: 'ASUS Zenbook 14 / Legion Slim 5',
              why: 'Chọn Zenbook nếu ưu tiên mỏng nhẹ 1.2kg; chọn Legion Slim nếu cần GPU RTX.',
            },
          ],
        },
      ],
    },

    'do-hoa': {
      headline: 'Khóa chặt màn hình 100% sRGB / OLED trước mọi thông số khác',
      software: ['Figma', 'Photoshop', 'Illustrator', 'Premiere', 'Blender'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'Tốt cho 2D, Figma, Photoshop; dựng video dài hoặc 3D Blender sẽ chậm vì thiếu GPU rời.',
          specs: {
            cpu: 'R5-7535HS / i5-12450H / M1',
            ram: '16GB RAM',
            gpu: 'iGPU mạnh cho 2D / Figma',
            storage: 'SSD 512GB',
            screen: 'Bắt buộc 100% sRGB / OLED',
            weightCommute: '1.3–1.6 kg · Gọn nhẹ',
            weightDesk: '1.6–1.8 kg · Dễ gắn màn phụ',
          },
          models: [
            {
              name: 'Lenovo IdeaPad Slim 5 OLED',
              why: 'Màn OLED 100% DCI-P3 giúp làm bài Photoshop, Illustrator đúng màu in ấn.',
            },
            {
              name: 'ASUS Vivobook 14 / 15 OLED',
              why: 'Độ sáng cao, phủ màu rộng cho thiết kế 2D, thương hiệu và giao diện Figma.',
            },
            {
              name: 'MacBook Air M1 16GB (lướt)',
              why: 'Màu màn hình đồng nhất khi kiểm tra trên điện thoại, chạy Adobe 2D ổn định.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'RAM 16GB đủ học đại đa số môn, riêng kỹ xảo After Effects nặng nên ưu tiên bản lên 32GB.',
          specs: {
            cpu: 'R7-7840HS / i5-13500H',
            ram: '16GB (ưu tiên nâng 32GB)',
            gpu: 'RTX 3050 6GB (hoặc M2)',
            storage: 'SSD 512GB–1TB',
            screen: '2.2K–2.8K 100% sRGB / OLED',
            weightCommute: '1.4–1.7 kg · Dòng Creator',
            weightDesk: '1.8–2.1 kg · Có RTX dựng 3D',
          },
          models: [
            {
              name: 'ASUS Vivobook Pro 15 OLED',
              why: 'Kết hợp màn OLED chuẩn màu và card rời RTX tăng tốc xuất video Premiere & Blender.',
            },
            {
              name: 'Lenovo IdeaPad Pro 5 14 / 16',
              why: 'Màn đẹp sắc nét, không nặng cồng kềnh như máy gaming khi mang đi học.',
            },
            {
              name: 'MacBook Air M2 (16GB)',
              why: 'Màu sắc tin cậy, pin 10 tiếng, gọn 1.24kg cực hợp sinh viên thiên về 2D/UI.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Ngân sách cao; cân nhắc rõ hướng đi 2D/Video (MacBook) hay 3D chuyên sâu (Windows RTX).',
          specs: {
            cpu: 'Core Ultra 7 / R7-8845HS / M3',
            ram: '24GB–32GB RAM',
            gpu: 'RTX 4050 / 4060 8GB',
            storage: 'SSD 1TB NVMe',
            screen: '2.8K–3K OLED / Liquid Retina',
            weightCommute: '1.5–1.7 kg · Pin dài',
            weightDesk: '1.8–2.2 kg · Render nhanh',
          },
          models: [
            {
              name: 'MacBook Pro 14 (16–24GB)',
              why: 'Màn Liquid Retina XDR cực chuẩn, xuất video nhanh và giữ hiệu năng khi chạy pin.',
            },
            {
              name: 'ASUS ProArt / Zenbook Pro',
              why: 'Cân màu chuẩn Pantone từ nhà máy, card RTX 4060 xử lý mượt After Effects & 3D.',
            },
            {
              name: 'Lenovo Yoga Pro 7 / Legion Slim',
              why: 'Màn 3K 100% P3 sắc nét đi kèm hiệu năng dựng hình mạnh, ngoại hình tinh tế.',
            },
          ],
        },
      ],
    },

    'kien-truc': {
      headline: 'Windows · GPU RTX VRAM ≥ 6GB · tản nhiệt lớn & phím số Numpad',
      software: ['AutoCAD', 'Revit', 'SketchUp', '3ds Max', 'Enscape / ETABS'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'VRAM 4GB sẽ giới hạn tốc độ khi chạy phối cảnh Enscape/Lumion phức tạp ở năm 3–4.',
          specs: {
            cpu: 'i5-12450H / i7-10850H',
            ram: '16GB · 2 khe → 32GB',
            gpu: 'RTX 3050 / Quadro T2000',
            storage: 'SSD 512GB NVMe',
            screen: '15.6" FHD IPS + Numpad',
            weightCommute: '~2.2–2.4 kg · Mang kèm sạc',
            weightDesk: '~2.4 kg · Tản nhiệt lớn',
          },
          models: [
            {
              name: 'Dell Precision 7550 / ThinkPad P15 (cũ)',
              why: 'Khung chắc, bàn phím số Numpad nhập dự toán nhanh, nâng 32GB RAM dễ dàng.',
            },
            {
              name: 'HP Victus 15 (RTX 3050)',
              why: 'Chạy mượt AutoCAD 2D/3D, SketchUp và Revit kết cấu cơ bản trong năm 1–2.',
            },
            {
              name: 'Acer Nitro 5 / Lenovo IdeaPad Gaming (cũ lướt)',
              why: 'Có card RTX hỗ trợ bật Enscape/Lumion cơ bản trong ngân sách giới hạn.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'Cần cắm sạc công suất thực khi render và dự trù thêm chi phí nâng lên 32GB RAM năm 3.',
          specs: {
            cpu: 'i5-13450HX / R7-7435HS',
            ram: '16GB DDR5 → 32GB',
            gpu: 'RTX 3050 6GB / 4050 6GB',
            storage: 'SSD 512GB (2 khe M.2)',
            screen: '15.6"–16" 100% sRGB',
            weightCommute: '~2.2–2.4 kg · Phím Numpad',
            weightDesk: '~2.4 kg · Cắm sạc khi render',
          },
          models: [
            {
              name: 'Lenovo LOQ 15 (RTX 4050 6GB)',
              why: '6GB VRAM kéo mượt Enscape/D5 Render, màn 100% sRGB chuẩn ánh sáng nội thất.',
            },
            {
              name: 'HP Victus 16',
              why: 'Không gian nhìn bản vẽ mặt bằng thoáng hơn, đầy đủ cụm phím số bên phải.',
            },
            {
              name: 'ASUS TUF Gaming F15 / A15',
              why: 'Tản nhiệt ổn định khi xuất phối cảnh dài, có sẵn 2 khe RAM và 2 khe SSD.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Trọng lượng máy + sạc lớn (~3kg tổng), ít cơ động khi phải đi bộ xa.',
          specs: {
            cpu: 'i7-13650HX / R7-8845HS',
            ram: '32GB DDR5 sẵn',
            gpu: 'RTX 4060 8GB VRAM',
            storage: 'SSD 1TB NVMe',
            screen: '16" 2.5K 100% sRGB',
            weightCommute: '~2.2–2.4 kg · Sạc 230W',
            weightDesk: '~2.5 kg · Tản buồng hơi',
          },
          models: [
            {
              name: 'Lenovo Legion 5 / Legion Pro 5',
              why: 'RTX 4060 8GB chạy đủ công suất TGP, màn 2.5K cực nét khi soi chi tiết vật liệu.',
            },
            {
              name: 'ASUS ROG Strix G16',
              why: 'Giữ xung CPU/GPU ổn định suốt nhiều giờ render Lumion/V-Ray đồ án tốt nghiệp.',
            },
            {
              name: 'Acer Predator Helios Neo 16',
              why: 'Hiệu năng CPU dòng HX mạnh mẽ cho cả kết cấu SAP2000/ETABS lẫn diễn họa 3D.',
            },
          ],
        },
      ],
    },

    'kinh-te': {
      headline: 'Mỏng nhẹ 1.2–1.5kg · Pin 7–10h · RAM 16GB (tránh mua máy Gaming nặng)',
      software: ['Excel', 'PowerPoint', 'Canva / CapCut', 'MISA (Kế toán)', 'Power BI'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'Vỏ chủ yếu bằng nhựa hoặc máy doanh nhân cũ; độ phủ màu màn hình ở mức phổ thông.',
          specs: {
            cpu: 'i5-1235U / R5-7530U',
            ram: '16GB RAM',
            gpu: 'iGPU tích hợp · Mát êm',
            storage: 'SSD 512GB',
            screen: '14"–15.6" FHD IPS',
            weightCommute: '1.3–1.5 kg · Gọn vừa balo',
            weightDesk: '1.5–1.7 kg · Có phím số',
          },
          models: [
            {
              name: 'Lenovo IdeaPad Slim 3 / 5 (16GB)',
              why: 'Mở 30 tab trình duyệt + Excel + Canva mượt mà, giá hợp túi tiền tân sinh viên.',
            },
            {
              name: 'ASUS Vivobook 14 / 15',
              why: 'Bản 14" gọn cho Ngôn ngữ/Du lịch; bản 15.6" có phím số cực hợp Kế toán/Tài chính.',
            },
            {
              name: 'ThinkPad T14 / Dell Latitude 7420 (cũ)',
              why: 'Khung vỏ doanh nhân chắc chắn, bàn phím làm tiểu luận Luật/Ngôn ngữ rất sướng.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'RAM đa số hàn liền trên bo mạch — bắt buộc chốt bản 16GB ngay lúc mua.',
          specs: {
            cpu: 'Core Ultra 5 / R7-8840U / M2',
            ram: '16GB LPDDR5',
            gpu: 'Intel Arc / Radeon / Apple',
            storage: 'SSD 512GB',
            screen: '14" 16:10 100% sRGB / OLED',
            weightCommute: '1.15–1.4 kg · Pin 8–12h',
            weightDesk: '1.4–1.6 kg · Màn 15.6" rộng',
          },
          models: [
            {
              name: 'ASUS Zenbook 14 OLED',
              why: 'Mỏng sang, màn OLED rực đẹp hợp cả Marketing số, có sẵn HDMI cắm máy chiếu.',
            },
            {
              name: 'MacBook Air M1 / M2 (16GB)',
              why: 'Siêu êm, nhẹ 1.24kg cho QTKD, Marketing, Ngôn ngữ, Quản trị khách sạn – du lịch.',
            },
            {
              name: 'HP Pavilion Plus 14 / Aero 13',
              why: 'Bỏ vừa cả túi xách nhỏ, sạc chung củ GaN 65W với điện thoại rất tiện.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Hiệu năng thừa so với môn học đại cương; chỉ nên chọn nếu ưu tiên độ siêu nhẹ lâu dài.',
          specs: {
            cpu: 'Core Ultra 7 / Apple M3',
            ram: '16GB–24GB RAM',
            gpu: 'Tích hợp thế hệ mới',
            storage: 'SSD 512GB–1TB',
            screen: '14"–15" 2.5K / Retina',
            weightCommute: '1.0–1.3 kg · Pin 12–15h',
            weightDesk: '1.3–1.5 kg · Bàn phím êm',
          },
          models: [
            {
              name: 'MacBook Air M3 (16GB)',
              why: 'Pin thực tế cả ngày đi thực tập không cần mang sạc, màn hình và loa rất tốt.',
            },
            {
              name: 'LG Gram 14 / 15',
              why: 'Màn hình lớn nhưng nhẹ như một cuốn sách, đi thuyết trình cả ngày không mỏi vai.',
            },
            {
              name: 'ThinkPad X1 Carbon / Zenbook S 14',
              why: 'Hoàn thiện cao cấp, bàn phím gõ khóa luận hàng trăm trang cực thoải mái.',
            },
          ],
        },
      ],
    },

    'suc-khoe': {
      headline: 'Gọn bền mang đi Viện / Phòng Lab · Pin dài · Màn chống chói dịu mắt',
      software: ['Word / Excel', 'SPSS / R', 'Zotero', 'AutoCAD 2D (Môi trường)'],
      tiers: [
        {
          tierLabel: 'Tiết kiệm',
          tradeoff: 'Đủ đáp ứng 100% học phần báo cáo & thống kê; chỉ hạn chế nếu bạn học thêm dựng video nặng.',
          specs: {
            cpu: 'R5-7530U / i5-1235U–1335U',
            ram: '16GB RAM',
            gpu: 'iGPU tích hợp (đủ CAD 2D)',
            storage: 'SSD 512GB',
            screen: '14" FHD IPS chống chói',
            weightCommute: '1.3–1.5 kg · Bền đi Viện/Lab',
            weightDesk: '1.5–1.6 kg · Đủ cổng HDMI',
          },
          models: [
            {
              name: 'Lenovo IdeaPad Slim 3 / 5 (16GB)',
              why: 'Chạy mượt phần mềm thống kê SPSS/R và mở hàng chục tài liệu PDF dược thư.',
            },
            {
              name: 'ASUS Vivobook 14 / HP 14s (16GB)',
              why: 'Cắm thẳng máy chiếu báo cáo chuyên đề ở bệnh viện/nhà máy không lo thiếu cổng.',
            },
            {
              name: 'ThinkPad T14 / Latitude 5420 (cũ)',
              why: 'Chịu va đập tốt khi di chuyển nhiều giữa giảng đường, phòng thí nghiệm và viện.',
            },
          ],
        },
        {
          tierLabel: 'Cân bằng',
          tradeoff: 'Chi phí cao hơn mức tối thiểu nhưng đổi lại vỏ kim loại bền và thời lượng pin dài.',
          specs: {
            cpu: 'Core Ultra 5 / R7-8840U',
            ram: '16GB LPDDR5',
            gpu: 'Intel Arc / Radeon tích hợp',
            storage: 'SSD 512GB',
            screen: '14" 16:10 IPS dịu mắt',
            weightCommute: '1.2–1.4 kg · Pin 8–10h',
            weightDesk: '1.4–1.5 kg · Màn 16:10 rộng',
          },
          models: [
            {
              name: 'ASUS Zenbook 14',
              why: 'Mang đi thực tập lâm sàng gọn nhẹ, đủ cổng USB-A/HDMI/Type-C.',
            },
            {
              name: 'Lenovo ThinkBook 14 / Yoga Slim 6',
              why: 'Bàn phím gõ báo cáo thí nghiệm êm, chạy Windows tương thích tốt AutoCAD 2D/GIS.',
            },
            {
              name: 'Dell Inspiron 14 / Vostro 14',
              why: 'Hệ sinh thái bảo hành rộng, máy mát êm phù hợp học và viết khóa luận.',
            },
          ],
        },
        {
          tierLabel: 'Đồ án nặng',
          tradeoff: 'Vượt mức cần thiết cho đa số sinh viên khối Sức khỏe — cân nhắc tiết kiệm cho học liệu.',
          specs: {
            cpu: 'Core Ultra 7 / R7 dòng U',
            ram: '16GB–32GB RAM',
            gpu: 'Tích hợp tiết kiệm điện',
            storage: 'SSD 512GB–1TB',
            screen: '14" 2.5K chống chói',
            weightCommute: '1.0–1.25 kg · Siêu nhẹ',
            weightDesk: '1.3–1.4 kg · Pin cả ngày',
          },
          models: [
            {
              name: 'LG Gram 14',
              why: 'Cực kỳ dễ chịu khi bỏ balo di chuyển cả ngày tại bệnh viện hoặc phòng nghiên cứu.',
            },
            {
              name: 'ThinkPad X1 Carbon',
              why: 'Độ bền cao nhất phân khúc mỏng nhẹ, phù hợp soạn khóa luận & nghiên cứu dài hơi.',
            },
            {
              name: 'ASUS Zenbook S 14',
              why: 'Pin bền cả ngày không cần mang sạc, màn hình dịu mắt khi đọc tài liệu ban đêm.',
            },
          ],
        },
      ],
    },
  }

  const CHECKLIST_ITEMS = [
    'Mở Task Manager soi đúng mã CPU và xem còn khe RAM trống không.',
    'Kiểm tra điểm chết màn hình và xác nhận chuẩn 100% sRGB nếu học Đồ họa / Kiến trúc.',
    'Chạy lệnh powercfg /batteryreport xem độ chai pin thực tế (đặc biệt khi mua máy cũ).',
    'Kiểm tra dung lượng SSD (≥ 512GB) và sức khỏe ổ cứng.',
    'Gõ thử toàn bộ phím, lắc nhẹ bản lề và thử touchpad.',
    'Cắm thử cổng sạc, USB-A, USB-C, HDMI, loa và webcam.',
    'Xác nhận phiếu bảo hành, hóa đơn và thời gian bao test đổi trả.',
  ]

  const COMPARISONS = [
    { title: 'RAM khe rời hay RAM hàn chết?', verdict: 'Kỹ thuật/CNTT chọn khe rời', text: 'RAM có khe rời giúp năm 3 nâng từ 16GB lên 32GB mà không phải bán đổi máy. RAM hàn chỉ nên mua khi chọn sẵn từ 16GB trở lên.' },
    { title: 'Mỏng nhẹ hay Gaming / Hiệu năng cao?', verdict: 'Cân cả củ sạc trước khi mua', text: 'Kinh tế, Ngôn ngữ, Sức khỏe ưu tiên 1.2–1.5kg pin bền; Kỹ thuật và Kiến trúc cần thân dày tản nhiệt 2 quạt.' },
    { title: 'Màn hình 100% sRGB vs 45% NTSC?', verdict: 'Bắt buộc soi nếu làm hình ảnh', text: 'Màn 45% NTSC làm màu thiết kế bị bệt và lệch khi in ấn hoặc xem trên điện thoại.' },
    { title: 'iPad có thay thế được Laptop không?', verdict: 'Không thay thế hoàn toàn', text: 'Năm 2–4 làm tiểu luận Word/Excel phức tạp, thi trực tuyến hoặc chạy phần mềm ngành vẫn bắt buộc cần Laptop.' },
    { title: 'Chọn Windows hay macOS?', verdict: 'Kỹ thuật/Kiến trúc/Kế toán → Windows', text: 'AutoCAD/PLC/Revit/MISA tương thích tốt nhất trên Windows; macOS phù hợp Văn phòng, UI/UX, Marketing và lập trình Web/Mobile.' },
  ]

  const MAJOR_NOTES = {
    'Cơ điện tử': 'Đặc thù 13 học phần chuyên ngành (CAD, Vi điều khiển, PLC, Robot): bắt buộc Windows x86 và có khe nâng lên 32GB RAM ở năm 3.',
    'Công nghệ kỹ thuật ô tô': 'Cần Windows chạy CAD 2D/3D và phần mềm mô phỏng/tra cứu mạch điện ô tô ổn định.',
    'Công nghệ kỹ thuật điều khiển và tự động hóa': 'Chạy TIA Portal / MATLAB Simulink và ưu tiên đủ cổng USB-A / LAN kết nối PLC thật.',
    'Công nghệ kỹ thuật môi trường (Công nghệ nước)': 'Có bản vẽ hệ thống xử lý nước (AutoCAD 2D / GIS) nên chọn máy Windows 16GB RAM.',
    'Trí tuệ nhân tạo ứng dụng': 'Nếu ngân sách dưới 20 triệu, ưu tiên máy mát 16GB RAM rồi tận dụng GPU miễn phí trên Google Colab / Kaggle.',
    'Thiết kế đồ họa số': 'Điều kiện tiên quyết là màn hình 100% sRGB trở lên — tránh màn 45% NTSC gây sai màu khi in.',
    'Kỹ thuật xây dựng': 'Thiên về AutoCAD, Revit kết cấu, ETABS và dự toán — rất nên chọn máy có bàn phím số Numpad.',
    'Kiến trúc': 'Đồ án diễn họa 3D nặng GPU nhất trường — ưu tiên card rời RTX VRAM ≥ 6GB và màn 100% sRGB.',
    'Kiến trúc nội thất': 'Cần đồng thời chuẩn màu ánh sáng (100% sRGB) và card RTX đủ VRAM cho 3ds Max / V-Ray / Enscape.',
    'Kế toán': 'Nên chọn máy Windows (có cụm phím số Numpad) để chạy mượt phần mềm kế toán MISA và phím tắt Excel.',
    'Kế toán định hướng ACCA': 'Ưu tiên Windows + 16GB RAM xử lý bảng tính tài chính lớn, MISA và Power BI.',
    'Công nghệ tài chính': 'Kết hợp Tài chính & Dữ liệu (Python, SQL, Power BI) nên chọn tối thiểu 16GB RAM.',
    'Marketing': 'Nếu tự làm thêm Canva, CapCut PC nên chọn bản 16GB RAM và màn hình màu chuẩn.',
    'Marketing số và công nghệ Marketing': 'Mở nhiều tab trình quản lý quảng cáo & dựng clip ngắn — ưu tiên 16GB RAM và màn 100% sRGB.',
    'Quản trị kinh doanh thời trang': 'Làm lookbook & nhận diện sản phẩm nhiều — ưu tiên màn hình 100% sRGB trên thân máy mỏng nhẹ.',
    'Ngôn ngữ Anh': 'Không nên mua iPad thay hoàn toàn Laptop vì năm 2–4 làm tiểu luận và công cụ dịch thuật vẫn cần Laptop.',
    'Ngôn ngữ Hàn Quốc': 'Ưu tiên máy 14 inch mỏng nhẹ gõ bộ gõ đa ngôn ngữ êm, không dùng iPad thay thế hoàn toàn.',
    'Ngôn ngữ Trung Quốc': 'Ưu tiên bàn phím êm, pin bền mang lên lớp và tra từ điển đa tab mượt trên 16GB RAM.',
    'Ngôn ngữ Nhật': 'Gọn nhẹ ~1.3kg, pin bền cả ngày, không cần mua máy gaming nặng lưng.',
  }

  const BLOCKS = ['Tất cả', 'Kỹ thuật', 'Kinh tế – Xã hội – Ngôn ngữ', 'Sức khỏe']
  const BUDGETS = ['<15 triệu', '15–20 triệu', '≥20 triệu']
  const BUDGET_SHORT = ['<15tr', '15–20tr', '≥20tr']
  const DETAIL_ANGLES = [
    { id: 'front', label: 'Chính diện' },
    { id: 'left', label: 'Góc trái' },
    { id: 'right', label: 'Góc phải' },
    { id: 'ports', label: 'Cạnh tản nhiệt' },
  ]

  const SPEC_ICONS = {
    cpu: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    ram: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    gpu: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    storage: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg>',
    screen: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
    weight: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
  }

  /* ================= 3. TIỆN ÍCH & ĐỒ HỌA SVG SHOWROOMLAPTOP ================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function normalizeVi(value) {
    return String(value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd')
      .toLowerCase()
      .trim()
  }

  function getCircularOffset(index, activeIndex, total) {
    let diff = index - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  function readChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem('eaut-checklist') || 'null')
      if (Array.isArray(saved) && saved.length === CHECKLIST_ITEMS.length) {
        return saved.map(function (v) {
          return v === true
        })
      }
    } catch (_err) {
      /* localStorage có thể bị tắt ở chế độ riêng tư */
    }
    return CHECKLIST_ITEMS.map(function () {
      return false
    })
  }

  function saveChecklist(list) {
    try {
      localStorage.setItem('eaut-checklist', JSON.stringify(list))
    } catch (_err) {
      /* bỏ qua lỗi lưu trữ */
    }
  }

  function renderLaptopMarkup(opts) {
    const uid = opts.uid
    const variant = opts.variant
    const label = opts.label
    const angle = opts.angle || 'front'
    const angles = opts.angles || null
    const decorative = Boolean(opts.decorative)
    const tilt = opts.tilt || { rx: 0, ry: 0, resting: true }

    const isThick = variant === 'thick-vents'
    const isSlim = variant === 'slim-light' || variant === 'slim-chart'
    const realPhotoSrc = !decorative ? (angles && (angles[angle] || angles.front)) : (angles && angles.front)

    const tiltStyle =
      !decorative && (tilt.rx !== 0 || tilt.ry !== 0)
        ? ' style="transform: rotateX(' + tilt.rx.toFixed(2) + 'deg) rotateY(' + tilt.ry.toFixed(2) + 'deg);"'
        : ''
    const restingAttr = tilt.resting ? 'true' : 'false'

    if (realPhotoSrc) {
      return (
        '<div class="showroom-tilt-stage">' +
        '<div class="showroom-tilt-body" data-resting="' + restingAttr + '"' + tiltStyle + '>' +
        '<img src="' + escapeHtml(realPhotoSrc) + '" alt="' + (decorative ? '' : 'Ảnh thật laptop hồ sơ ' + escapeHtml(label)) + '"' +
        (decorative ? ' aria-hidden="true"' : '') +
        ' draggable="false" class="laptop-real-photo" data-fallback-uid="' + escapeHtml(uid) + '" />' +
        '</div></div>'
      )
    }

    const baseHeight = isThick ? 24 : isSlim ? 10 : 15
    const baseTop = 282 - baseHeight
    const lidY = isThick ? 34 : isSlim ? 44 : 40
    const lidHeight = baseTop - lidY - 6

    if (!decorative && angle === 'ports') {
      const deckH = isThick ? 40 : isSlim ? 18 : 26
      const deckY = 178 - deckH / 2
      let portsInner = ''

      if (isThick || variant === 'blueprint-screen') {
        let vents = ''
        for (let slot = 0; slot < 8; slot++) {
          vents +=
            '<rect x="' + (126 + slot * 19) + '" y="' + (deckY + 12) + '" width="11" height="' + (deckH - 24) + '" rx="2" fill="#F5DC26" fill-opacity="0.82" />'
        }
        portsInner =
          '<g>' +
          '<rect x="116" y="' + (deckY + 8) + '" width="168" height="' + (deckH - 16) + '" rx="4" fill="#09101D" />' +
          vents +
          '<rect x="322" y="' + (deckY + 10) + '" width="32" height="' + (deckH - 20) + '" rx="3" fill="#09101D" stroke="#60A5FA" />' +
          '<rect x="368" y="' + (deckY + 12) + '" width="34" height="' + (deckH - 24) + '" rx="3" fill="#09101D" stroke="#94A3B8" />' +
          '<rect x="418" y="' + (deckY + 12) + '" width="30" height="' + (deckH - 24) + '" rx="2" fill="#09101D" stroke="#60A5FA" />' +
          '<rect x="462" y="' + (deckY + 12) + '" width="30" height="' + (deckH - 24) + '" rx="2" fill="#09101D" stroke="#60A5FA" />' +
          '<rect x="508" y="' + (deckY + 14) + '" width="22" height="' + (deckH - 28) + '" rx="5" fill="#09101D" stroke="#F5DC26" />' +
          '<circle cx="554" cy="' + (deckY + deckH / 2) + '" r="6" fill="#09101D" stroke="#94A3B8" />' +
          '</g>'
      } else {
        portsInner =
          '<g>' +
          '<rect x="136" y="' + (deckY + deckH / 2 - 4) + '" width="24" height="8" rx="4" fill="#0F172A" stroke="#F5DC26" />' +
          '<rect x="174" y="' + (deckY + deckH / 2 - 4) + '" width="24" height="8" rx="4" fill="#0F172A" stroke="#F5DC26" />' +
          '<rect x="218" y="' + (deckY + deckH / 2 - 5) + '" width="32" height="10" rx="2.5" fill="#0F172A" stroke="#94A3B8" />' +
          '<circle cx="272" cy="' + (deckY + deckH / 2) + '" r="5" fill="#0F172A" stroke="#94A3B8" />' +
          '<rect x="488" y="' + (deckY + deckH / 2 - 5) + '" width="28" height="10" rx="2" fill="#0F172A" stroke="#94A3B8" />' +
          '</g>'
      }

      return (
        '<div class="showroom-tilt-stage">' +
        '<svg viewBox="0 0 720 326" class="laptop-svg" role="img" aria-label="Góc cạnh cổng kết nối và khe tản nhiệt hồ sơ ' + escapeHtml(label) + '">' +
        '<defs>' +
        '<radialGradient id="pshadow-' + uid + '" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="rgba(10, 18, 34, 0.48)" />' +
        '<stop offset="68%" stop-color="rgba(10, 18, 34, 0.16)" />' +
        '<stop offset="100%" stop-color="rgba(10, 18, 34, 0)" />' +
        '</radialGradient>' +
        '<linearGradient id="pdeck-' + uid + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="' + (isThick ? '#64748B' : '#E2E8F0') + '" />' +
        '<stop offset="50%" stop-color="' + (isThick ? '#334155' : '#CBD5E1') + '" />' +
        '<stop offset="100%" stop-color="' + (isThick ? '#0F172A' : '#64748B') + '" />' +
        '</linearGradient>' +
        '</defs>' +
        '<ellipse cx="360" cy="264" rx="295" ry="18" fill="url(#pshadow-' + uid + ')" />' +
        '<rect x="92" y="' + (deckY - 12) + '" width="536" height="10" rx="5" fill="#1E293B" stroke="#64748B" stroke-width="1.2" />' +
        '<rect x="84" y="' + deckY + '" width="552" height="' + deckH + '" rx="' + (isSlim ? 8 : 10) + '" fill="url(#pdeck-' + uid + ')" stroke="#1E293B" stroke-width="1.6" />' +
        portsInner +
        '<rect x="128" y="' + (deckY + deckH) + '" width="46" height="5" rx="2" fill="#0F172A" />' +
        '<rect x="546" y="' + (deckY + deckH) + '" width="46" height="5" rx="2" fill="#0F172A" />' +
        '</svg></div>'
      )
    }

    let screenArt = ''
    if (variant === 'thick-vents') {
      screenArt =
        '<g>' +
        '<g stroke="rgba(147, 197, 253, 0.14)" stroke-width="1">' +
        '<line x1="210" y1="' + (lidY + 26) + '" x2="210" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="260" y1="' + (lidY + 26) + '" x2="260" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="310" y1="' + (lidY + 26) + '" x2="310" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="360" y1="' + (lidY + 26) + '" x2="360" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="410" y1="' + (lidY + 26) + '" x2="410" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="460" y1="' + (lidY + 26) + '" x2="460" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="510" y1="' + (lidY + 26) + '" x2="510" y2="' + (lidY + lidHeight - 20) + '" />' +
        '<line x1="170" y1="' + (lidY + 66) + '" x2="550" y2="' + (lidY + 66) + '" />' +
        '<line x1="170" y1="' + (lidY + 116) + '" x2="550" y2="' + (lidY + 116) + '" />' +
        '<line x1="170" y1="' + (lidY + 166) + '" x2="550" y2="' + (lidY + 166) + '" />' +
        '</g>' +
        '<g transform="translate(274, ' + (lidY + 112) + ')">' +
        '<circle cx="0" cy="0" r="54" fill="none" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="6 4" />' +
        '<circle cx="0" cy="0" r="38" fill="rgba(59, 130, 246, 0.14)" stroke="#93C5FD" stroke-width="2" />' +
        '<circle cx="0" cy="0" r="14" fill="#0F172A" stroke="#F5DC26" stroke-width="2" />' +
        '<line x1="-68" y1="0" x2="68" y2="0" stroke="rgba(255,255,255,0.28)" stroke-width="1" />' +
        '<line x1="0" y1="-64" x2="0" y2="64" stroke="rgba(255,255,255,0.28)" stroke-width="1" />' +
        '<rect x="-5" y="-47" width="10" height="8" rx="1.5" fill="#93C5FD" />' +
        '<rect x="-5" y="39" width="10" height="8" rx="1.5" fill="#93C5FD" />' +
        '<rect x="-47" y="-5" width="8" height="10" rx="1.5" fill="#93C5FD" />' +
        '<rect x="39" y="-5" width="8" height="10" rx="1.5" fill="#93C5FD" />' +
        '</g>' +
        '<rect x="366" y="' + (lidY + 46) + '" width="174" height="128" rx="8" fill="rgba(15, 23, 42, 0.72)" stroke="rgba(147, 197, 253, 0.3)" />' +
        '<rect x="382" y="' + (lidY + 64) + '" width="66" height="8" rx="4" fill="#60A5FA" />' +
        '<rect x="382" y="' + (lidY + 80) + '" width="142" height="5" rx="2.5" fill="rgba(148,163,184,0.35)" />' +
        '<circle cx="412" cy="' + (lidY + 124) + '" r="22" fill="none" stroke="#F5DC26" stroke-width="1.8" />' +
        '<circle cx="412" cy="' + (lidY + 124) + '" r="6" fill="#F5DC26" />' +
        '<circle cx="486" cy="' + (lidY + 124) + '" r="22" fill="none" stroke="#60A5FA" stroke-width="1.8" />' +
        '<circle cx="486" cy="' + (lidY + 124) + '" r="6" fill="#60A5FA" />' +
        '<rect x="382" y="' + (lidY + 156) + '" width="66" height="9" rx="2.5" fill="#3B82F6" fill-opacity="0.45" stroke="#93C5FD" stroke-width="1" />' +
        '<rect x="456" y="' + (lidY + 156) + '" width="66" height="9" rx="2.5" fill="#F5DC26" fill-opacity="0.28" stroke="#F5DC26" stroke-width="1" />' +
        '</g>'
    } else if (variant === 'code-screen') {
      screenArt =
        '<g>' +
        '<rect x="172" y="' + (lidY + 30) + '" width="66" height="' + (lidHeight - 56) + '" rx="4" fill="rgba(255,255,255,0.05)" />' +
        '<rect x="182" y="' + (lidY + 44) + '" width="42" height="5" rx="2.5" fill="#818CF8" />' +
        '<rect x="182" y="' + (lidY + 58) + '" width="34" height="4" rx="2" fill="rgba(255,255,255,0.28)" />' +
        '<rect x="182" y="' + (lidY + 70) + '" width="46" height="4" rx="2" fill="rgba(255,255,255,0.22)" />' +
        '<rect x="182" y="' + (lidY + 82) + '" width="38" height="4" rx="2" fill="rgba(255,255,255,0.22)" />' +
        '<g transform="translate(254, ' + (lidY + 42) + ')">' +
        '<rect x="0" y="0" width="76" height="6" rx="3" fill="#A78BFA" />' +
        '<rect x="86" y="0" width="118" height="6" rx="3" fill="#38BDF8" />' +
        '<rect x="18" y="18" width="142" height="6" rx="3" fill="#E2E8F0" fill-opacity="0.8" />' +
        '<rect x="18" y="36" width="96" height="6" rx="3" fill="#34D399" />' +
        '<rect x="122" y="36" width="84" height="6" rx="3" fill="#F5DC26" />' +
        '<rect x="34" y="54" width="176" height="6" rx="3" fill="#CBD5E1" fill-opacity="0.65" />' +
        '<rect x="34" y="72" width="128" height="6" rx="3" fill="#38BDF8" fill-opacity="0.85" />' +
        '<rect x="18" y="90" width="154" height="6" rx="3" fill="#A78BFA" fill-opacity="0.85" />' +
        '<rect x="0" y="108" width="64" height="6" rx="3" fill="#F472B6" />' +
        '<rect x="0" y="132" width="276" height="24" rx="5" fill="rgba(16, 185, 129, 0.14)" stroke="rgba(52, 211, 153, 0.4)" />' +
        '</g></g>'
    } else if (variant === 'color-bands') {
      screenArt =
        '<g>' +
        '<rect x="182" y="' + (lidY + 34) + '" width="64" height="' + (lidHeight - 66) + '" rx="8" fill="#F43F5E" />' +
        '<rect x="256" y="' + (lidY + 34) + '" width="64" height="' + (lidHeight - 66) + '" rx="8" fill="#F59E0B" />' +
        '<rect x="330" y="' + (lidY + 34) + '" width="64" height="' + (lidHeight - 66) + '" rx="8" fill="#10B981" />' +
        '<rect x="404" y="' + (lidY + 34) + '" width="64" height="' + (lidHeight - 66) + '" rx="8" fill="#3B82F6" />' +
        '<rect x="478" y="' + (lidY + 34) + '" width="60" height="' + (lidHeight - 66) + '" rx="8" fill="#A855F7" />' +
        '</g>'
    } else if (variant === 'blueprint-screen') {
      screenArt =
        '<g stroke="#FDE68A" stroke-opacity="0.75" fill="none">' +
        '<rect x="186" y="' + (lidY + 34) + '" width="348" height="' + (lidHeight - 64) + '" stroke-opacity="0.25" />' +
        '<line x1="186" y1="' + (lidY + 114) + '" x2="534" y2="' + (lidY + 114) + '" stroke-opacity="0.2" />' +
        '<line x1="360" y1="' + (lidY + 34) + '" x2="360" y2="' + (lidY + lidHeight - 30) + '" stroke-dasharray="4 4" stroke-opacity="0.4" />' +
        '<polygon points="240,192 360,124 480,192 360,228" stroke-width="1.8" fill="rgba(245, 158, 11, 0.14)" />' +
        '<polygon points="282,168 360,88 438,168 360,196" stroke-width="1.8" fill="rgba(253, 230, 138, 0.16)" />' +
        '</g>'
    } else if (variant === 'slim-light') {
      screenArt =
        '<g>' +
        '<rect x="190" y="' + (lidY + 38) + '" width="160" height="106" rx="8" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(110, 231, 183, 0.35)" />' +
        '<rect x="206" y="' + (lidY + 58) + '" width="90" height="8" rx="4" fill="#6EE7B7" />' +
        '<rect x="206" y="' + (lidY + 76) + '" width="126" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />' +
        '<rect x="206" y="' + (lidY + 90) + '" width="108" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />' +
        '<rect x="366" y="' + (lidY + 38) + '" width="164" height="106" rx="8" fill="rgba(255,255,255,0.06)" />' +
        '<rect x="384" y="' + (lidY + 114) + '" width="22" height="18" rx="3" fill="#34D399" />' +
        '<rect x="416" y="' + (lidY + 96) + '" width="22" height="36" rx="3" fill="#34D399" />' +
        '<rect x="448" y="' + (lidY + 78) + '" width="22" height="54" rx="3" fill="#F5DC26" />' +
        '<rect x="480" y="' + (lidY + 60) + '" width="22" height="72" rx="3" fill="#6EE7B7" />' +
        '</g>'
    } else if (variant === 'slim-chart') {
      screenArt =
        '<g>' +
        '<g stroke="rgba(148, 163, 184, 0.16)" stroke-width="1">' +
        '<line x1="186" y1="' + (lidY + 70) + '" x2="534" y2="' + (lidY + 70) + '" />' +
        '<line x1="186" y1="' + (lidY + 112) + '" x2="534" y2="' + (lidY + 112) + '" />' +
        '<line x1="186" y1="' + (lidY + 154) + '" x2="534" y2="' + (lidY + 154) + '" />' +
        '</g>' +
        '<polyline points="186,196 238,176 282,188 324,116 360,198 406,144 464,158 534,118" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
        '<circle cx="324" cy="116" r="5" fill="#F5DC26" />' +
        '<circle cx="406" cy="144" r="4.5" fill="#38BDF8" />' +
        '<circle cx="534" cy="118" r="5" fill="#34D399" />' +
        '</g>'
    }

    let thickBaseVents = ''
    if (isThick) {
      thickBaseVents =
        '<g>' +
        '<rect x="114" y="' + (baseTop + 6) + '" width="108" height="12" rx="3" fill="#0F172A" stroke="#475569" stroke-width="0.9" />' +
        '<g fill="#F5DC26" fill-opacity="0.82">' +
        '<rect x="122" y="' + (baseTop + 9) + '" width="11" height="6" rx="1" />' +
        '<rect x="137" y="' + (baseTop + 9) + '" width="11" height="6" rx="1" />' +
        '<rect x="152" y="' + (baseTop + 9) + '" width="11" height="6" rx="1" />' +
        '<rect x="167" y="' + (baseTop + 9) + '" width="11" height="6" rx="1" />' +
        '<rect x="182" y="' + (baseTop + 9) + '" width="11" height="6" rx="1" />' +
        '<rect x="197" y="' + (baseTop + 9) + '" width="17" height="6" rx="1" />' +
        '</g>' +
        '<rect x="498" y="' + (baseTop + 6) + '" width="108" height="12" rx="3" fill="#0F172A" stroke="#475569" stroke-width="0.9" />' +
        '<g fill="#60A5FA" fill-opacity="0.88">' +
        '<rect x="506" y="' + (baseTop + 9) + '" width="16" height="6" rx="1" />' +
        '<rect x="526" y="' + (baseTop + 9) + '" width="12" height="6" rx="1" />' +
        '<rect x="542" y="' + (baseTop + 9) + '" width="12" height="6" rx="1" />' +
        '<rect x="558" y="' + (baseTop + 9) + '" width="12" height="6" rx="1" />' +
        '<rect x="574" y="' + (baseTop + 9) + '" width="12" height="6" rx="1" />' +
        '<rect x="590" y="' + (baseTop + 9) + '" width="10" height="6" rx="1" />' +
        '</g>' +
        '<rect x="138" y="284" width="38" height="3.5" rx="1.5" fill="#0F172A" />' +
        '<rect x="544" y="284" width="38" height="3.5" rx="1.5" fill="#0F172A" />' +
        '</g>'
    }

    const shadowShiftX = !decorative ? -tilt.ry * 1.6 : 0
    const roleAttrs = decorative
      ? ' aria-hidden="true"'
      : ' role="img" aria-label="Hình minh họa laptop cho hồ sơ ' + escapeHtml(label) + '"'

    return (
      '<div class="showroom-tilt-stage">' +
      '<div class="showroom-tilt-body" data-resting="' + restingAttr + '"' + tiltStyle + '>' +
      '<svg viewBox="0 0 720 326" class="laptop-svg"' + roleAttrs + '>' +
      '<defs>' +
      '<radialGradient id="shadow-' + uid + '" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="rgba(10, 18, 34, 0.52)" />' +
      '<stop offset="62%" stop-color="rgba(10, 18, 34, 0.22)" />' +
      '<stop offset="100%" stop-color="rgba(10, 18, 34, 0)" />' +
      '</radialGradient>' +
      '<linearGradient id="lid-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + (isSlim ? '#475569' : '#2D3748') + '" />' +
      '<stop offset="52%" stop-color="#1A2232" />' +
      '<stop offset="100%" stop-color="#0E1420" />' +
      '</linearGradient>' +
      '<linearGradient id="deck-' + uid + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="' + (isThick ? '#334155' : '#94A3B8') + '" />' +
      '<stop offset="12%" stop-color="' + (isThick ? '#64748B' : '#E2E8F0') + '" />' +
      '<stop offset="50%" stop-color="' + (isThick ? '#94A3B8' : '#F1F5F9') + '" />' +
      '<stop offset="88%" stop-color="' + (isThick ? '#64748B' : '#CBD5E1') + '" />' +
      '<stop offset="100%" stop-color="' + (isThick ? '#1E293B' : '#64748B') + '" />' +
      '</linearGradient>' +
      '<linearGradient id="screen-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#091224" />' +
      '<stop offset="100%" stop-color="#122342" />' +
      '</linearGradient>' +
      '<linearGradient id="glare-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="rgba(255,255,255,0.12)" />' +
      '<stop offset="48%" stop-color="rgba(255,255,255,0.02)" />' +
      '<stop offset="100%" stop-color="rgba(255,255,255,0)" />' +
      '</linearGradient>' +
      '</defs>' +
      '<ellipse data-shadow-main="true" cx="' + (360 + shadowShiftX).toFixed(2) + '" cy="296" rx="' + (isThick ? 300 : 272) + '" ry="20" fill="url(#shadow-' + uid + ')" />' +
      '<ellipse data-shadow-core="true" cx="' + (360 + shadowShiftX * 0.6).toFixed(2) + '" cy="285" rx="' + (isThick ? 250 : 230) + '" ry="7" fill="rgba(8, 15, 28, 0.42)" />' +
      '<rect x="146" y="' + lidY + '" width="428" height="' + lidHeight + '" rx="' + (isSlim ? 16 : 12) + '" fill="url(#lid-' + uid + ')" stroke="' + (isSlim ? '#CBD5E1' : '#64748B') + '" stroke-opacity="0.65" stroke-width="1.8" />' +
      '<circle cx="360" cy="' + (lidY + 9) + '" r="2.2" fill="#64748B" />' +
      '<circle cx="368" cy="' + (lidY + 9) + '" r="1.3" fill="#22C55E" />' +
      '<rect x="160" y="' + (lidY + 17) + '" width="400" height="' + (lidHeight - 30) + '" rx="6" fill="url(#screen-' + uid + ')" />' +
      screenArt +
      '<polygon points="160,' + (lidY + 17) + ' 388,' + (lidY + 17) + ' 266,' + (lidY + lidHeight - 13) + ' 160,' + (lidY + lidHeight - 13) + '" fill="url(#glare-' + uid + ')" />' +
      '<rect x="192" y="' + (baseTop - 6) + '" width="336" height="6" rx="2.5" fill="#0B1120" />' +
      '<path d="M ' + (isThick ? 86 : 104) + ' ' + baseTop + ' L ' + (isThick ? 634 : 616) + ' ' + baseTop + ' L ' + (isThick ? 620 : 604) + ' 284 L ' + (isThick ? 100 : 116) + ' 284 Z" fill="url(#deck-' + uid + ')" stroke="' + (isThick ? '#1E293B' : '#64748B') + '" stroke-width="1.4" />' +
      '<rect x="322" y="' + baseTop + '" width="76" height="' + (isSlim ? 3.5 : 5) + '" rx="2" fill="#334155" />' +
      thickBaseVents +
      '</svg></div></div>'
    )
  }

  /* ================= 4. TRẠNG THÁI ỨNG DỤNG ================= */
  const state = {
    majorName: 'Cơ điện tử',
    activeIdx: 0,
    prevIdx: 0,
    displayedIdx: 0,
    contentFading: false,
    specFlashing: false,
    budget: 1, // 0: <15tr, 1: 15-20tr, 2: >=20tr
    pickerOpen: false,
    query: '',
    blockFilter: 'Tất cả',
    detailOpen: false,
    detailAngle: 'front',
    checked: readChecklist(),
    copyTimer: null,
    fadeTimer: null,
    flashTimer: null,
    swipeStartX: null,
    didSwipe: false,
    observer: null,
  }

  /* ================= 5. DOM REFERENCES ================= */
  const el = {
    root: document.documentElement,
    scrollBar: document.getElementById('scroll-progress-bar'),
    bgStack: document.getElementById('hero-bg-stack'),
    heroPickerBtn: document.getElementById('hero-picker-btn'),
    heroMajorName: document.getElementById('hero-major-name'),
    arena: document.getElementById('showroom-arena'),
    giantTitle: document.getElementById('hero-giant-title'),
    carouselTrack: document.getElementById('carousel-track'),
    prevBtn: document.getElementById('prev-profile-btn'),
    nextBtn: document.getElementById('next-profile-btn'),
    dockIndex: document.getElementById('dock-index'),
    dockBudgetGroup: document.getElementById('dock-budget-group'),
    dockSpecGrid: document.getElementById('dock-spec-grid'),
    compareHeading: document.getElementById('compare-heading'),
    personalNoteBox: document.getElementById('personal-note-box'),
    comparePickerBtn: document.getElementById('compare-picker-btn'),
    copyBtn: document.getElementById('copy-summary-btn'),
    copyLabel: document.getElementById('copy-summary-label'),
    printBtn: document.getElementById('print-btn'),
    tierGrid: document.getElementById('tier-grid'),
    checklistCounter: document.getElementById('checklist-counter'),
    checklistResetBtn: document.getElementById('checklist-reset-btn'),
    checklistBar: document.getElementById('checklist-bar'),
    checklistGrid: document.getElementById('checklist-grid'),
    qaList: document.getElementById('qa-list'),
    floatingBar: document.getElementById('floating-bar'),
    floatingPickerBtn: document.getElementById('floating-picker-btn'),
    floatingMajorName: document.getElementById('floating-major-name'),
    floatingBudgetGroup: document.getElementById('floating-budget-group'),
    pickerModal: document.getElementById('picker-modal'),
    pickerCloseBtn: document.getElementById('picker-close-btn'),
    searchInput: document.getElementById('major-search-input'),
    blockFilterGroup: document.getElementById('block-filter-group'),
    majorResults: document.getElementById('major-results'),
    detailModal: document.getElementById('detail-modal'),
    detailCloseBtn: document.getElementById('detail-close-btn'),
    detailSubtitle: document.getElementById('detail-subtitle'),
    detailTitle: document.getElementById('detail-title'),
    detailStage: document.getElementById('detail-laptop-stage'),
    detailAngleGroup: document.getElementById('detail-angle-group'),
    detailSpecGrid: document.getElementById('detail-spec-grid'),
  }

  function getCurrentMajor() {
    return (
      MAJORS.find(function (m) {
        return m.name === state.majorName
      }) || MAJORS[4]
    )
  }

  function getSpecItems(tier) {
    return [
      { label: 'CPU', value: tier.specs.cpu, icon: SPEC_ICONS.cpu },
      { label: 'RAM', value: tier.specs.ram, icon: SPEC_ICONS.ram },
      { label: 'GPU', value: tier.specs.gpu, icon: SPEC_ICONS.gpu },
      { label: 'SSD', value: tier.specs.storage, icon: SPEC_ICONS.storage },
      { label: 'Màn hình', value: tier.specs.screen, icon: SPEC_ICONS.screen },
      { label: 'Trọng lượng', value: tier.specs.weightCommute, icon: SPEC_ICONS.weight },
    ]
  }

  /* ================= 6. KHỞI TẠO CÁC THÀNH PHẦN CỐ ĐỊNH (6 LỚP NỀN + 6 SLOT LAPTOP) ================= */
  const bgLayers = []
  const slotNodes = []
  const slotButtons = []

  function initStaticShowroom() {
    el.bgStack.innerHTML = PROFILES.map(function (p) {
      return (
        '<div class="showroom-bg-layer" style="background: linear-gradient(180deg, ' +
        p.topColor +
        ' 0%, ' +
        p.topColor +
        ' 22%, ' +
        p.floorColor +
        ' 100%);"></div>'
      )
    }).join('')

    Array.prototype.forEach.call(el.bgStack.children, function (node) {
      bgLayers.push(node)
    })

    el.carouselTrack.innerHTML = PROFILES.map(function (p, idx) {
      return (
        '<div class="laptop-slot-wrap showroom-laptop-slot" data-slot-idx="' + idx + '">' +
        '<button type="button" class="laptop-hit-btn" data-hit-idx="' + idx + '">' +
        renderLaptopMarkup({
          uid: 'slot-' + p.id,
          variant: p.laptopVariant,
          label: p.displayTitle,
          angles: p.angles,
          decorative: idx !== state.activeIdx,
        }) +
        '<span class="laptop-hover-hint">Xem 4 góc</span>' +
        '</button>' +
        '</div>'
      )
    }).join('')

    Array.prototype.forEach.call(el.carouselTrack.children, function (slotNode) {
      slotNodes.push(slotNode)
      const btn = slotNode.querySelector('.laptop-hit-btn')
      slotButtons.push(btn)

      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-hit-idx'))
        if (idx !== state.activeIdx) return
        if (state.didSwipe) {
          state.didSwipe = false
          return
        }
        openDetailModal()
      })

      btn.addEventListener('mousemove', function (e) {
        const idx = Number(btn.getAttribute('data-hit-idx'))
        if (idx !== state.activeIdx) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const rect = btn.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
        applyCenterTilt(btn, -ny * 5.5, nx * 9.5, false)
      })

      btn.addEventListener('mouseleave', function () {
        resetCenterTilt(btn)
      })
    })

    /* Gắn fallback nếu người dùng thêm đường dẫn ảnh thật bị lỗi */
    el.carouselTrack.addEventListener(
      'error',
      function (e) {
        const target = e.target
        if (target && target.tagName === 'IMG' && target.classList.contains('laptop-real-photo')) {
          const btn = target.closest('.laptop-hit-btn')
          if (!btn) return
          const idx = Number(btn.getAttribute('data-hit-idx'))
          const p = PROFILES[idx]
          p.angles = { left: null, front: null, right: null, ports: null }
          btn.innerHTML =
            renderLaptopMarkup({
              uid: 'slot-' + p.id,
              variant: p.laptopVariant,
              label: p.displayTitle,
              angles: null,
              decorative: idx !== state.activeIdx,
            }) + '<span class="laptop-hover-hint">Xem 4 góc</span>'
        }
      },
      true,
    )

    /* Hỏi đáp thông số cố định ở Dải 3 */
    el.qaList.innerHTML = COMPARISONS.map(function (item) {
      return (
        '<details class="qa-item">' +
        '<summary class="qa-summary">' +
        '<span class="qa-title-wrap">' +
        '<span>' + escapeHtml(item.title) + '</span>' +
        '<span class="font-mono qa-verdict">' + escapeHtml(item.verdict) + '</span>' +
        '</span>' +
        '<svg class="qa-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
        '</summary>' +
        '<p class="qa-body">' + escapeHtml(item.text) + '</p>' +
        '</details>'
      )
    }).join('')
  }

  function applyCenterTilt(btn, rx, ry, resting) {
    const body = btn.querySelector('.showroom-tilt-body')
    if (!body) return
    body.setAttribute('data-resting', resting ? 'true' : 'false')
    body.style.transform = resting ? '' : 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)'
    const shadowMain = btn.querySelector('[data-shadow-main="true"]')
    const shadowCore = btn.querySelector('[data-shadow-core="true"]')
    const shiftX = resting ? 0 : -ry * 1.6
    if (shadowMain) shadowMain.setAttribute('cx', (360 + shiftX).toFixed(2))
    if (shadowCore) shadowCore.setAttribute('cx', (360 + shiftX * 0.6).toFixed(2))
  }

  function resetCenterTilt(btn) {
    if (btn) applyCenterTilt(btn, 0, 0, true)
  }

  /* ================= 7. CẬP NHẬT GIAO DIỆN ================= */
  function observeReveals() {
    if (state.observer) state.observer.disconnect()
    const cards = document.querySelectorAll('.reveal-card:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(cards, function (c) {
        c.classList.add('is-in')
      })
      return
    }
    state.observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            state.observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    Array.prototype.forEach.call(cards, function (c) {
      state.observer.observe(c)
    })
  }

  function updateShowroomCarousel() {
    const activeProfile = PROFILES[state.activeIdx]
    el.root.style.setProperty('--top-color', activeProfile.topColor)
    el.root.style.setProperty('--floor-color', activeProfile.floorColor)
    el.arena.setAttribute('aria-label', 'Trưng bày hồ sơ ' + activeProfile.displayTitle)

    bgLayers.forEach(function (layer, idx) {
      layer.style.opacity = idx === state.activeIdx ? '1' : '0'
    })

    slotNodes.forEach(function (slot, idx) {
      const offset = getCircularOffset(idx, state.activeIdx, PROFILES.length)
      const prevOffset = getCircularOffset(idx, state.prevIdx, PROFILES.length)
      const isCenter = offset === 0

      const oppositeWrap =
        Math.abs(offset) >= 2 &&
        Math.abs(prevOffset) >= 2 &&
        Math.sign(offset) !== Math.sign(prevOffset)
      const skipTransition = oppositeWrap || Math.abs(offset - prevOffset) > 3

      if (skipTransition) {
        slot.classList.remove('showroom-laptop-slot')
      } else {
        slot.classList.add('showroom-laptop-slot')
      }

      let tx = '0vw'
      let scale = 1
      let opacity = 1
      let blurPx = 0
      let zIndex = 10

      if (isCenter) {
        tx = '0vw'
        scale = 1
        opacity = 1
        blurPx = 0
        zIndex = 15
      } else if (offset === -1) {
        tx = '-48vw'
        scale = 0.58
        opacity = 0.55
        blurPx = 3
        zIndex = 8
      } else if (offset === 1) {
        tx = '48vw'
        scale = 0.58
        opacity = 0.55
        blurPx = 3
        zIndex = 8
      } else if (offset === -2) {
        tx = '-82vw'
        scale = 0.42
        opacity = 0
        blurPx = 6
        zIndex = 4
      } else if (offset === 2) {
        tx = '82vw'
        scale = 0.42
        opacity = 0
        blurPx = 6
        zIndex = 4
      } else {
        tx = prevOffset < 0 ? '-95vw' : '95vw'
        scale = 0.35
        opacity = 0
        blurPx = 8
        zIndex = 1
      }

      slot.style.zIndex = String(zIndex)
      slot.style.opacity = String(opacity)
      slot.style.filter = 'blur(' + blurPx + 'px)'
      slot.style.transform = 'translate3d(' + tx + ', 0, 0) scale(' + scale + ')'
      if (isCenter) {
        slot.removeAttribute('aria-hidden')
      } else {
        slot.setAttribute('aria-hidden', 'true')
      }

      const btn = slotButtons[idx]
      btn.classList.toggle('is-center', isCenter)
      btn.disabled = !isCenter
      btn.tabIndex = isCenter ? 0 : -1
      if (isCenter) {
        btn.setAttribute('aria-label', 'Xem chi tiết laptop hồ sơ ' + PROFILES[idx].displayTitle)
      } else {
        btn.removeAttribute('aria-label')
        resetCenterTilt(btn)
      }

      if (skipTransition) {
        /* Khôi phục class chuyển động ở frame kế tiếp sau khi đặt xong vị trí ẩn */
        window.requestAnimationFrame(function () {
          slot.classList.add('showroom-laptop-slot')
        })
      }
    })
  }

  function renderDock() {
    const displayedProfile = PROFILES[state.displayedIdx]
    const displayedAdvice = ADVICE[displayedProfile.id]
    const displayedTier = displayedAdvice.tiers[state.budget]
    const specItems = getSpecItems(displayedTier)

    el.giantTitle.textContent = displayedProfile.displayTitle
    el.giantTitle.classList.toggle('is-fading', state.contentFading)
    el.dockIndex.textContent =
      '0' + (state.displayedIdx + 1) + ' / 0' + PROFILES.length + ' · ' + displayedTier.tierLabel

    el.dockBudgetGroup.innerHTML = BUDGETS.map(function (opt, idx) {
      return (
        '<button type="button" class="seg-btn" data-budget-idx="' +
        idx +
        '" aria-pressed="' +
        (state.budget === idx ? 'true' : 'false') +
        '">' +
        escapeHtml(opt) +
        '</button>'
      )
    }).join('')

    el.dockSpecGrid.classList.toggle('is-dim', state.contentFading || state.specFlashing)
    el.dockSpecGrid.innerHTML = specItems
      .map(function (s) {
        return (
          '<div class="spec-cell">' +
          '<div class="spec-label">' +
          s.icon +
          '<span>' +
          escapeHtml(s.label) +
          '</span></div>' +
          '<p class="font-mono spec-value">' +
          escapeHtml(s.value) +
          '</p>' +
          '</div>'
        )
      })
      .join('')
  }

  function renderBandsAndFloating() {
    const major = getCurrentMajor()
    const majorAdvice = ADVICE[major.profileId]
    const personalNote = MAJOR_NOTES[major.name]

    el.heroMajorName.textContent = major.name
    el.floatingMajorName.textContent = major.name

    /* Thanh nổi dưới đáy */
    el.floatingBudgetGroup.innerHTML = BUDGET_SHORT.map(function (label, idx) {
      return (
        '<button type="button" class="floating-budget-btn" data-budget-idx="' +
        idx +
        '" aria-pressed="' +
        (state.budget === idx ? 'true' : 'false') +
        '">' +
        escapeHtml(label) +
        '</button>'
      )
    }).join('')

    /* Dải 1: So sánh 3 mức giá & 9 dòng máy của ngành hiện tại */
    el.compareHeading.textContent = 'Ngành ' + major.name + ': nên chọn mức giá nào?'
    if (personalNote) {
      el.personalNoteBox.hidden = false
      el.personalNoteBox.innerHTML = '<strong>Lưu ý riêng:</strong> ' + escapeHtml(personalNote)
    } else {
      el.personalNoteBox.hidden = true
      el.personalNoteBox.textContent = ''
    }

    el.tierGrid.innerHTML = majorAdvice.tiers
      .map(function (tier, idx) {
        const isSelected = state.budget === idx
        const isRecommended = idx === 1
        const modelsHtml = tier.models
          .map(function (m) {
            return (
              '<li class="tier-model-item">' +
              '<p class="tier-model-name">' + escapeHtml(m.name) + '</p>' +
              '<p class="tier-model-why">' + escapeHtml(m.why) + '</p>' +
              '</li>'
            )
          })
          .join('')

        return (
          '<article class="reveal-card is-in tier-card' +
          (isSelected ? ' is-selected' : '') +
          '" data-tier-card="' +
          idx +
          '">' +
          '<div>' +
          '<div class="tier-card-head">' +
          '<span class="font-mono tier-pill">' +
          escapeHtml(tier.tierLabel + ' · ' + BUDGETS[idx]) +
          '</span>' +
          (isRecommended ? '<span class="tier-popular">Phổ biến</span>' : '') +
          '</div>' +
          '<dl class="font-mono tier-specs-dl">' +
          '<div class="tier-spec-row"><dt>CPU</dt><dd>' + escapeHtml(tier.specs.cpu) + '</dd></div>' +
          '<div class="tier-spec-row"><dt>RAM</dt><dd>' + escapeHtml(tier.specs.ram) + '</dd></div>' +
          '<div class="tier-spec-row"><dt>GPU</dt><dd>' + escapeHtml(tier.specs.gpu) + '</dd></div>' +
          '<div class="tier-spec-row"><dt>Màn hình</dt><dd>' + escapeHtml(tier.specs.screen) + '</dd></div>' +
          '</dl>' +
          '<div class="tier-models-wrap">' +
          '<p class="tier-models-label">3 dòng máy tham khảo</p>' +
          '<ul class="tier-models-list">' +
          modelsHtml +
          '</ul>' +
          '</div>' +
          '</div>' +
          '<div class="tier-tradeoff"><strong>Đánh đổi cần biết:</strong> ' +
          escapeHtml(tier.tradeoff) +
          '</div>' +
          '</article>'
        )
      })
      .join('')

    observeReveals()
  }

  function renderChecklist() {
    const completed = state.checked.filter(Boolean).length
    const total = CHECKLIST_ITEMS.length
    el.checklistCounter.textContent = 'Đã kiểm: ' + completed + '/' + total
    el.checklistResetBtn.hidden = completed === 0
    el.checklistBar.style.width = ((completed / total) * 100).toFixed(1) + '%'

    el.checklistGrid.innerHTML = CHECKLIST_ITEMS.map(function (item, idx) {
      const done = state.checked[idx]
      return (
        '<label class="reveal-card is-in check-item' + (done ? ' is-checked' : '') + '">' +
        '<span class="check-item-left">' +
        '<input type="checkbox" class="check-input" data-check-idx="' + idx + '"' + (done ? ' checked' : '') + ' />' +
        '<span class="check-text">' + escapeHtml(item) + '</span>' +
        '</span>' +
        (done
          ? '<svg class="icon-yellow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
          : '') +
        '</label>'
      )
    }).join('')
  }

  function renderPickerModal() {
    el.heroPickerBtn.setAttribute('aria-expanded', state.pickerOpen ? 'true' : 'false')
    el.pickerModal.hidden = !state.pickerOpen
    if (!state.pickerOpen) return

    el.blockFilterGroup.innerHTML = BLOCKS.map(function (blk) {
      return (
        '<button type="button" class="block-pill" data-block-val="' +
        escapeHtml(blk) +
        '" aria-pressed="' +
        (state.blockFilter === blk ? 'true' : 'false') +
        '">' +
        escapeHtml(blk) +
        '</button>'
      )
    }).join('')

    const q = normalizeVi(state.query)
    const matches = MAJORS.filter(function (m) {
      if (state.blockFilter !== 'Tất cả' && m.block !== state.blockFilter) return false
      if (!q) return true
      return normalizeVi(m.name + ' ' + m.block).indexOf(q) !== -1
    })

    if (matches.length === 0) {
      el.majorResults.innerHTML = '<p class="empty-majors">Không tìm thấy ngành phù hợp.</p>'
      return
    }

    const currentName = getCurrentMajor().name
    el.majorResults.innerHTML = matches
      .map(function (m) {
        const selected = m.name === currentName
        return (
          '<button type="button" class="major-pill" data-major-val="' +
          escapeHtml(m.name) +
          '" aria-pressed="' +
          (selected ? 'true' : 'false') +
          '">' +
          escapeHtml(m.name) +
          '</button>'
        )
      })
      .join('')
  }

  function renderDetailModal() {
    el.detailModal.hidden = !state.detailOpen
    if (!state.detailOpen) return

    const activeProfile = PROFILES[state.activeIdx]
    const major = getCurrentMajor()
    const tier = ADVICE[activeProfile.id].tiers[state.budget]
    const specItems = getSpecItems(tier)

    el.detailModal.setAttribute('aria-label', 'Chi tiết hồ sơ ' + activeProfile.displayTitle)
    el.detailSubtitle.textContent = major.name + ' · ' + BUDGETS[state.budget]
    el.detailTitle.textContent = activeProfile.displayTitle

    // Chỉ xoay 3D giả lập khi rơi về SVG; ảnh thật đa góc đã có sẵn góc chụp riêng
    const hasAnglePhoto = Boolean(activeProfile.angles && activeProfile.angles[state.detailAngle])
    const tilt =
      !hasAnglePhoto && state.detailAngle === 'left'
        ? { rx: 3, ry: 22, resting: false }
        : !hasAnglePhoto && state.detailAngle === 'right'
          ? { rx: 3, ry: -22, resting: false }
          : { rx: 0, ry: 0, resting: true }

    el.detailStage.innerHTML = renderLaptopMarkup({
      uid: 'detail-' + activeProfile.id + '-' + state.detailAngle,
      variant: activeProfile.laptopVariant,
      label: activeProfile.displayTitle,
      angle: state.detailAngle,
      angles: activeProfile.angles,
      tilt: tilt,
      decorative: false,
    })

    el.detailAngleGroup.innerHTML = DETAIL_ANGLES.map(function (a) {
      return (
        '<button type="button" class="angle-btn" data-angle-val="' +
        a.id +
        '" aria-pressed="' +
        (state.detailAngle === a.id ? 'true' : 'false') +
        '">' +
        escapeHtml(a.label) +
        '</button>'
      )
    }).join('')

    el.detailSpecGrid.innerHTML = specItems
      .map(function (s) {
        return (
          '<div class="detail-spec-card">' +
          '<div class="spec-label">' + s.icon + '<span>' + escapeHtml(s.label) + '</span></div>' +
          '<p class="font-mono spec-value">' + escapeHtml(s.value) + '</p>' +
          '</div>'
        )
      })
      .join('')
  }

  /* ================= 8. HÀNH ĐỘNG & TƯƠNG TÁC ================= */
  function triggerSpecFlash() {
    state.specFlashing = true
    renderDock()
    if (state.flashTimer) window.clearTimeout(state.flashTimer)
    state.flashTimer = window.setTimeout(function () {
      state.specFlashing = false
      renderDock()
    }, 180)
  }

  function changeBudget(nextBudget) {
    if (nextBudget === state.budget) return
    state.budget = nextBudget
    triggerSpecFlash()
    renderBandsAndFloating()
    if (state.detailOpen) renderDetailModal()
  }

  function syncProfileByIndex(nextIndex, keepMajor) {
    const normalized = ((nextIndex % PROFILES.length) + PROFILES.length) % PROFILES.length
    const profileChanged = normalized !== state.activeIdx

    if (profileChanged) {
      state.prevIdx = state.activeIdx
      state.activeIdx = normalized
    }

    if (!keepMajor) {
      const targetProfileId = PROFILES[normalized].id
      const rep =
        targetProfileId === 'ky-thuat'
          ? MAJORS.find(function (m) {
              return m.name === 'Cơ điện tử'
            })
          : MAJORS.find(function (m) {
              return m.profileId === targetProfileId
            })
      if (rep) state.majorName = rep.name
    }

    updateShowroomCarousel()
    renderBandsAndFloating()

    if (state.displayedIdx !== state.activeIdx) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      state.contentFading = true
      renderDock()
      if (state.fadeTimer) window.clearTimeout(state.fadeTimer)
      state.fadeTimer = window.setTimeout(
        function () {
          state.displayedIdx = state.activeIdx
          state.contentFading = false
          renderDock()
        },
        prefersReduced ? 120 : 220,
      )
    } else {
      renderDock()
    }
  }

  function stepProfile(delta) {
    const next = (((state.activeIdx + delta) % PROFILES.length) + PROFILES.length) % PROFILES.length
    syncProfileByIndex(next, false)
  }

  function chooseMajor(name) {
    const found = MAJORS.find(function (m) {
      return m.name === name
    })
    if (!found) return
    state.majorName = found.name
    state.pickerOpen = false
    state.query = ''
    el.searchInput.value = ''
    renderPickerModal()

    const idx = PROFILES.findIndex(function (p) {
      return p.id === found.profileId
    })
    if (idx >= 0) syncProfileByIndex(idx, true)
  }

  function openPickerModal() {
    state.pickerOpen = true
    renderPickerModal()
    window.setTimeout(function () {
      el.searchInput.focus()
    }, 40)
  }

  function closePickerModal() {
    state.pickerOpen = false
    renderPickerModal()
  }

  function openDetailModal() {
    state.detailAngle = 'front'
    state.detailOpen = true
    renderDetailModal()
    window.setTimeout(function () {
      el.detailCloseBtn.focus()
    }, 30)
  }

  function closeDetailModal() {
    state.detailOpen = false
    renderDetailModal()
  }

  function buildSummaryText() {
    const major = getCurrentMajor()
    const majorAdvice = ADVICE[major.profileId]
    const tier = majorAdvice.tiers[state.budget]
    const specs = getSpecItems(tier)
    const personalNote = MAJOR_NOTES[major.name]

    const lines = [
      'CHỌN ĐÚNG MÁY EAUT — ' + major.name,
      'Phương án: ' + tier.tierLabel + ' (' + BUDGETS[state.budget] + ')',
    ]
    specs.forEach(function (s) {
      lines.push('• ' + s.label + ': ' + s.value)
    })
    lines.push(
      'Dòng máy tham khảo: ' +
        tier.models
          .map(function (m) {
            return m.name
          })
          .join(', '),
    )
    if (personalNote) {
      lines.push('Lưu ý ngành ' + major.name + ': ' + personalNote)
    }
    lines.push('Định hướng tham khảo phi thương mại — đối chiếu đúng mã cấu hình thực tế khi mua.')
    return lines.join('\n')
  }

  function fallbackCopyText(text) {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch (_err) {
      ok = false
    }
    document.body.removeChild(ta)
    return ok
  }

  function handleCopySummary() {
    const text = buildSummaryText()
    const showCopied = function (msg) {
      el.copyLabel.textContent = msg
      if (state.copyTimer) window.clearTimeout(state.copyTimer)
      state.copyTimer = window.setTimeout(function () {
        el.copyLabel.textContent = 'Chép gửi phụ huynh'
      }, 3500)
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showCopied('Đã chép!')
        })
        .catch(function () {
          showCopied(fallbackCopyText(text) ? 'Đã chép!' : 'Không thể chép')
        })
    } else {
      showCopied(fallbackCopyText(text) ? 'Đã chép!' : 'Không thể chép')
    }
  }

  /* ================= 9. ĐĂNG KÝ SỰ KIỆN ================= */
  function bindEvents() {
    el.prevBtn.addEventListener('click', function () {
      stepProfile(-1)
    })
    el.nextBtn.addEventListener('click', function () {
      stepProfile(1)
    })

    el.heroPickerBtn.addEventListener('click', openPickerModal)
    el.comparePickerBtn.addEventListener('click', openPickerModal)
    el.floatingPickerBtn.addEventListener('click', openPickerModal)
    el.pickerCloseBtn.addEventListener('click', closePickerModal)
    el.pickerModal.addEventListener('click', function (e) {
      if (e.target === el.pickerModal) closePickerModal()
    })

    el.searchInput.addEventListener('input', function (e) {
      state.query = e.target.value
      renderPickerModal()
    })

    el.blockFilterGroup.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-block-val]')
      if (!btn) return
      state.blockFilter = btn.getAttribute('data-block-val')
      renderPickerModal()
    })

    el.majorResults.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-major-val]')
      if (!btn) return
      chooseMajor(btn.getAttribute('data-major-val'))
    })

    el.dockBudgetGroup.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-budget-idx]')
      if (btn) changeBudget(Number(btn.getAttribute('data-budget-idx')))
    })

    el.floatingBudgetGroup.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-budget-idx]')
      if (btn) changeBudget(Number(btn.getAttribute('data-budget-idx')))
    })

    el.tierGrid.addEventListener('click', function (e) {
      const card = e.target.closest('[data-tier-card]')
      if (card) changeBudget(Number(card.getAttribute('data-tier-card')))
    })

    el.copyBtn.addEventListener('click', handleCopySummary)
    el.printBtn.addEventListener('click', function () {
      window.print()
    })

    el.checklistGrid.addEventListener('change', function (e) {
      const input = e.target.closest('[data-check-idx]')
      if (!input) return
      const idx = Number(input.getAttribute('data-check-idx'))
      state.checked[idx] = Boolean(input.checked)
      saveChecklist(state.checked)
      renderChecklist()
    })

    el.checklistResetBtn.addEventListener('click', function () {
      state.checked = CHECKLIST_ITEMS.map(function () {
        return false
      })
      saveChecklist(state.checked)
      renderChecklist()
    })

    el.detailCloseBtn.addEventListener('click', closeDetailModal)
    el.detailModal.addEventListener('click', function (e) {
      if (e.target === el.detailModal) closeDetailModal()
    })
    el.detailAngleGroup.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-angle-val]')
      if (!btn) return
      state.detailAngle = btn.getAttribute('data-angle-val')
      renderDetailModal()
    })

    /* Vuốt ngang trên sân khấu Showroom */
    el.arena.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button[data-nav-btn="true"]')) return
      state.swipeStartX = e.clientX
      state.didSwipe = false
    })

    el.arena.addEventListener('pointerup', function (e) {
      if (state.swipeStartX === null) return
      const deltaX = e.clientX - state.swipeStartX
      state.swipeStartX = null
      if (Math.abs(deltaX) >= 48) {
        state.didSwipe = true
        stepProfile(deltaX < 0 ? 1 : -1)
      }
    })

    el.arena.addEventListener('pointercancel', function () {
      state.swipeStartX = null
    })

    /* Bàn phím: Mũi tên trái/phải đổi hồ sơ, Escape đóng hộp thoại */
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.pickerOpen) {
          closePickerModal()
          return
        }
        if (state.detailOpen) {
          closeDetailModal()
          return
        }
      }
      if (state.pickerOpen || state.detailOpen) return
      const tag = e.target && e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        stepProfile(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        stepProfile(-1)
      }
    })

    /* Tiến độ cuộn & thanh nổi dưới đáy */
    const onScroll = function () {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
      el.scrollBar.style.width = pct.toFixed(1) + '%'
      el.floatingBar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.68)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  }

  /* ================= 10. KHỞI CHẠY ================= */
  initStaticShowroom()
  updateShowroomCarousel()
  renderDock()
  renderBandsAndFloating()
  renderChecklist()
  bindEvents()
})()
