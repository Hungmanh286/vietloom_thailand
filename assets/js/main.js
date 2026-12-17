/*!
 * Blink Glow – landing page
 * Không phụ thuộc thư viện. Toàn bộ nội dung đã có sẵn trong HTML (SEO);
 * file này chỉ bổ sung tương tác: đổi màu/size/số lượng, đếm ngược, tóm tắt đơn, gửi form.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var IMG = 'assets/img/';

  /* ---------- Dữ liệu biến thể (khớp với HTML mặc định = màu đen) ---------- */
  var VARIANTS = {
    den: {
      sku: 'P01',
      short: 'ดำ',
      label: 'ดำ, ขลิบแดงและขาว',
      images: [
        { slug: 'den-mat-truoc', alt: 'เสื้อโปโลชายสีดำขลิบลายแดงขาว ด้านหน้า' },
        { slug: 'den-mat-sau', alt: 'เสื้อโปโลชายสีดำขลิบลาย ด้านหลัง' },
        { slug: 'den-gap-gon', alt: 'เสื้อโปโลชายสีดำขลิบลาย  พับเก็บ' },
        { slug: 'den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีดำขลิบลาย' },
        { slug: 'den-chi-tiet', alt: 'รายละเอียดเสื้อโปโลสีดำขลิบลาย: ปกทอสองเส้น กระดุมสลักตัวอักษร โลโก้พวงหรีดลอเรลปักสีแดง' }
      ]
    },
    navy: {
      sku: 'P02',
      short: 'กรมท่า',
      label: 'กรมท่า, ขลิบขาวและเทาอมน้ำเงิน',
      images: [
        { slug: 'navy-mat-truoc', alt: 'เสื้อโปโลชายสีกรมท่าขลิบลายขาวและเทาอมน้ำเงิน ด้านหน้า' },
        { slug: 'navy-mat-sau', alt: 'เสื้อโปโลชายสีกรมท่าขลิบลาย ด้านหลัง' },
        { slug: 'navy-gap-gon', alt: 'เสื้อโปโลชายสีกรมท่าขลิบลาย  พับเก็บ' },
        { slug: 'navy-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีกรมท่าขลิบลาย' },
        { slug: 'navy-nguoi-mau-2', alt: 'นายแบบสวมเสื้อโปโลชายสีกรมท่าขลิบลาย ท่ายืนพิงกำแพง' }
      ]
    },
    trang: {
      sku: 'P03',
      short: 'ขาว',
      label: 'ขาว, ขลิบแดงเลือดหมูและฟ้าอ่อน',
      images: [
        { slug: 'trang-mat-truoc', alt: 'เสื้อโปโลชายสีขาวขลิบลายแดงเลือดหมูและฟ้าอ่อน ด้านหน้า' },
        { slug: 'trang-mat-sau', alt: 'เสื้อโปโลชายสีขาวขลิบลาย ด้านหลัง' },
        { slug: 'trang-gap-gon', alt: 'เสื้อโปโลชายสีขาวขลิบลาย  พับเก็บ' },
        { slug: 'trang-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวขลิบลาย' },
        { slug: 'trang-can-canh', alt: 'ภาพใกล้ปกและขอบแขนขลิบลายแดงเลือดหมูและฟ้าอ่อนบนเสื้อโปโลสีขาว' }
      ]
    },
    // Mẫu thêm sau: chưa có ảnh người mẫu nên thư viện chỉ có 3 ảnh
    'den-vien-trang': {
      sku: 'P07',
      short: 'ดำ ขลิบขาว',
      label: 'ดำ, ขลิบขาว',
      images: [
        { slug: 'den-vien-trang-mat-truoc', alt: 'เสื้อโปโลชายสีดำขลิบลายขาว ด้านหน้า' },
        { slug: 'den-vien-trang-mat-sau', alt: 'เสื้อโปโลชายสีดำขลิบลายขาว ด้านหลัง' },
        { slug: 'den-vien-trang-gap-gon', alt: 'เสื้อโปโลชายสีดำขลิบลายขาว  พับเก็บ' }
      ]
    },
    // Mẫu thêm 14-12-2026: chưa có ảnh mặt sau (flat) nên phần cận cảnh chỉ soi mặt trước
    'trang-vien-den': {
      sku: 'P08',
      short: 'ขาว ขลิบดำ',
      label: 'ขาว, ขลิบดำ',
      flat: true,
      images: [
        { slug: 'trang-vien-den-mat-truoc', alt: 'เสื้อโปโลชายสีขาวขลิบลายดำ ด้านหน้า' },
        { slug: 'trang-vien-den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวขลิบลายดำ' },
        { slug: 'trang-vien-den-nguoi-mau-2', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวขลิบลายดำ  กับกางเกงสแล็คสีดำ' },
        { slug: 'trang-vien-den-can-canh', alt: 'ภาพใกล้ปกเสื้อขลิบลายดำและโลโก้ปักสีดำบนเสื้อโปโลสีขาว' },
        { slug: 'trang-vien-den-chi-tiet', alt: 'รายละเอียดปกเสื้อโปโลสีขาวทอขลิบดำสองเส้น ป้ายคอ และโลโก้ปักสีดำ' }
      ]
    },
    'den-caro': {
      sku: 'P04',
      short: 'ดำ ปกสก๊อต',
      label: 'ดำ, ปกสก๊อตเหลืองและขาว',
      images: [
        { slug: 'den-caro-mat-truoc', alt: 'เสื้อโปโลชายสีดำปกสก๊อตเหลืองและขาว ด้านหน้า' },
        { slug: 'den-caro-mat-sau', alt: 'เสื้อโปโลชายสีดำปกสก๊อตเหลืองและขาว ด้านหลัง' },
        { slug: 'den-caro-gap-gon', alt: 'เสื้อโปโลชายสีดำปกสก๊อตเหลืองและขาว  พับเก็บ' },
        { slug: 'den-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีดำปกสก๊อตเหลืองและขาว' },
        { slug: 'den-caro-nguoi-mau-2', alt: 'นายแบบสวมเสื้อโปโลชายสีดำปกสก๊อต มุมเอียง' }
      ]
    },
    'navy-caro': {
      sku: 'P05',
      short: 'กรมท่า ปกสก๊อต',
      label: 'กรมท่า, ปกสก๊อตเขียวและแดง',
      images: [
        { slug: 'navy-caro-mat-truoc', alt: 'เสื้อโปโลชายสีกรมท่าปกสก๊อตเขียวและแดง ด้านหน้า' },
        { slug: 'navy-caro-mat-sau', alt: 'เสื้อโปโลชายสีกรมท่าปกสก๊อตเขียวและแดง ด้านหลัง' },
        { slug: 'navy-caro-gap-gon', alt: 'เสื้อโปโลชายสีกรมท่าปกสก๊อตเขียวและแดง  พับเก็บ' },
        { slug: 'navy-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีกรมท่าปกสก๊อตเขียวและแดง' },
        { slug: 'navy-caro-can-canh', alt: 'ภาพใกล้ปกสก๊อตเขียวและแดงบนเสื้อโปโลสีกรมท่า' }
      ]
    },
    'trang-caro': {
      sku: 'P06',
      short: 'ขาว ปกสก๊อต',
      label: 'ขาว, ปกสก๊อตเขียวและแดง',
      images: [
        { slug: 'trang-caro-mat-truoc', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตเขียวและแดง ด้านหน้า' },
        { slug: 'trang-caro-mat-sau', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตเขียวและแดง ด้านหลัง' },
        { slug: 'trang-caro-gap-gon', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตเขียวและแดง  พับเก็บ' },
        { slug: 'trang-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวปกสก๊อตเขียวและแดง' },
        { slug: 'trang-caro-nguoi-mau-2', alt: 'นายแบบสวมแว่นและเสื้อโปโลชายสีขาวปกสก๊อตเขียวและแดง' }
      ]
    },
    'trang-caro-logo-do': {
      sku: 'P09',
      short: 'ขาว สก๊อต โลโก้แดง',
      label: 'ขาว, ปกสก๊อตเขียว โลโก้แดงเลือดหมู',
      flat: true,
      images: [
        { slug: 'trang-caro-logo-do-mat-truoc', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตเขียว โลโก้ปักแดงเลือดหมู ด้านหน้า' },
        { slug: 'trang-caro-logo-do-gap-gon', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตเขียว  พับเก็บ พร้อมคำอธิบายปก สาบเสื้อ ขอบแขน และโลโก้' },
        { slug: 'trang-caro-logo-do-nguoi-mau', alt: 'นายแบบสวมหมวกและเสื้อโปโลชายสีขาวปกสก๊อตเขียว โลโก้ปักแดงเลือดหมู' },
        { slug: 'trang-caro-logo-do-can-canh', alt: 'ภาพใกล้ปกสก๊อตเขียวและแดง โลโก้ปักแดงเลือดหมูบนเสื้อโปโลสีขาว' }
      ]
    },
    'trang-caro-den': {
      sku: 'P10',
      short: 'ขาว สก๊อตดำขาว',
      label: 'ขาว, ปกสก๊อตดำขาว',
      flat: true,
      images: [
        { slug: 'trang-caro-den-mat-truoc', alt: 'เสื้อโปโลชายสีขาวปกสก๊อตดำขาว ด้านหน้า พร้อมคำอธิบายปก สาบเสื้อ ขอบแขน และโลโก้' },
        { slug: 'trang-caro-den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวปกสก๊อตดำขาว  กับกางเกงสแล็คสีน้ำเงิน' },
        { slug: 'trang-caro-den-nguoi-mau-2', alt: 'นายแบบสวมเสื้อโปโลชายสีขาวปกสก๊อตดำขาว ภาพใกล้ตัวเสื้อ' },
        { slug: 'trang-caro-den-can-canh', alt: 'ภาพใกล้ปกสก๊อตดำขาวและโลโก้ปักสีดำบนเสื้อโปโลสีขาว' }
      ]
    },
    'den-caro-trang': {
      sku: 'P11',
      short: 'ดำ สก๊อตดำขาว',
      label: 'ดำ, ปกสก๊อตดำขาว',
      flat: true,
      images: [
        { slug: 'den-caro-trang-mat-truoc', alt: 'เสื้อโปโลชายสีดำปกสก๊อตดำขาวขอบขาว ด้านหน้า' },
        { slug: 'den-caro-trang-gap-gon', alt: 'เสื้อโปโลชายสีดำปกสก๊อตดำขาว  พับเก็บ' },
        { slug: 'den-caro-trang-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลชายสีดำปกสก๊อตดำขาว  กับกางเกงสีกากีเบจ' }
      ]
    }
  };

  // Khách đã mua (tên THẬT), 3 người mỗi màu. ขาว ปกสก๊อต dùng lại 3 tên của ดำ vì danh sách
  // gốc chỉ có 15 tên cho 6 màu (cần 18) — không bịa thêm tên mới.
  var BUYERS = {
    'den': ['Minh Nguyễn', 'Hoàng Phạm', 'Tuấn Anh'],
    'navy': ['Alex Trần', 'Khánh Bùi', 'David Nguyễn'],
    'trang': ['Đức Lê', 'Quốc Đặng', 'Henry Nguyễn'],
    'den-caro': ['Gia Huy', 'Ryan Phạm', 'Nhật Minh'],
    'navy-caro': ['Andy Hoàng', 'Thành Đỗ', 'Daniel Bùi'],
    'trang-caro': ['Minh Nguyễn', 'Hoàng Phạm', 'Tuấn Anh'],
    'den-vien-trang': ['Tiến Đặng', 'Văn Anh', 'Trần Phú', 'Văn Phạm']
  };

  // รายละเอียด để soi bằng kính lúp: face = mặt áo; x, y = vị trí (0-1) trên ảnh thư viện 4:5
  var DETAILS = {
    'den': [
      { title: 'ปกเสื้อขลิบลาย', desc: 'ปกเชิ้ตทอลายขลิบแดงและขาว', face: 'front', x: 0.595, y: 0.297 },
      { title: 'ขอบแขน', desc: 'ลายขลิบซ้ำที่ขอบแขน ดูเข้าชุดกันทันที', face: 'front', x: 0.843, y: 0.504 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีแดงบนพื้นสีดำ', face: 'front', x: 0.625, y: 0.432 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.37 }
    ],
    'navy': [
      { title: 'ปกเสื้อขลิบลาย', desc: 'ปกเชิ้ตทอลายขลิบขาวและเทาอมน้ำเงิน', face: 'front', x: 0.587, y: 0.309 },
      { title: 'ขอบแขน', desc: 'ลายขลิบขาวและเทาอมน้ำเงินซ้ำที่ขอบแขน', face: 'front', x: 0.81, y: 0.519 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีฟ้าอ่อนบนพื้นกรมท่า', face: 'front', x: 0.616, y: 0.463 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.37 }
    ],
    'trang': [
      { title: 'ปกเสื้อขลิบลาย', desc: 'ปกเชิ้ตทอลายขลิบแดงเลือดหมูและฟ้าอ่อน', face: 'front', x: 0.599, y: 0.284 },
      { title: 'ขอบแขน', desc: 'ลายขลิบซ้ำที่ขอบแขน ดูเข้าชุดกันทันที', face: 'front', x: 0.841, y: 0.505 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีแดงเลือดหมูบนพื้นสีขาว', face: 'front', x: 0.612, y: 0.426 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.494, y: 0.34 }
    ],
    'den-vien-trang': [
      { title: 'ปกเสื้อขลิบลาย', desc: 'ปกเชิ้ตทอลายขลิบขาวสองเส้น', face: 'front', x: 0.595, y: 0.29 },
      { title: 'ขอบแขน', desc: 'ลายขลิบขาวสองเส้นซ้ำที่ขอบแขน ดูเข้าชุดกันทันที', face: 'front', x: 0.835, y: 0.508 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีขาวบนพื้นสีดำ', face: 'front', x: 0.635, y: 0.43 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.345 }
    ],
    'den-caro': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตดำ เหลือง และขาว', face: 'front', x: 0.505, y: 0.285 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีเหลืองอ่อนบนพื้นสีดำ', face: 'front', x: 0.63, y: 0.407 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.348 },
      { title: 'ปกด้านหลังลายต่อเนื่อง', desc: 'ลายสก๊อตทอต่อเนื่องรอบคอเสื้อ มองจากด้านหลังก็ยังดูเรียบร้อย', face: 'back', x: 0.505, y: 0.235 }
    ],
    'navy-caro': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตเขียวและแดงบนพื้นกรมท่า', face: 'front', x: 0.5, y: 0.278 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีขาวบนพื้นกรมท่า', face: 'front', x: 0.611, y: 0.424 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.37 },
      { title: 'ปกด้านหลังลายต่อเนื่อง', desc: 'ลายสก๊อตทอต่อเนื่องรอบคอเสื้อ มองจากด้านหลังก็ยังดูเรียบร้อย', face: 'back', x: 0.5, y: 0.235 }
    ],
    'trang-caro': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตเขียวและแดงบนพื้นสีขาว', face: 'front', x: 0.495, y: 0.285 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีดำบนพื้นสีขาว', face: 'front', x: 0.625, y: 0.422 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.37 },
      { title: 'ปกด้านหลังลายต่อเนื่อง', desc: 'ลายสก๊อตทอต่อเนื่องรอบคอเสื้อ มองจากด้านหลังก็ยังดูเรียบร้อย', face: 'back', x: 0.5, y: 0.24 }
    ],
    'trang-vien-den': [
      { title: 'ปกเสื้อขลิบลาย', desc: 'ปกเชิ้ตทอลายขลิบดำสองเส้นบนพื้นสีขาว', face: 'front', x: 0.6, y: 0.275 },
      { title: 'ขอบแขน', desc: 'ลายขลิบดำสองเส้นซ้ำที่ขอบแขน ดูเข้าชุดกันทันที', face: 'front', x: 0.86, y: 0.535 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีดำบนพื้นสีขาว', face: 'front', x: 0.63, y: 0.445 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.49, y: 0.37 }
    ],
    'trang-caro-logo-do': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตเขียวและแดงบนพื้นสีขาว', face: 'front', x: 0.57, y: 0.27 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีแดงเลือดหมู ต่างจากแบบขาวสก๊อตโลโก้ดำ', face: 'front', x: 0.63, y: 0.445 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.49, y: 0.37 },
      { title: 'ขอบแขน', desc: 'ขอบแขนทอลายร่องเรียบ กระชับต้นแขน', face: 'front', x: 0.87, y: 0.505 }
    ],
    'trang-caro-den': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตดำขาว ขอบปกสีขาว', face: 'front', x: 0.58, y: 0.25 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักด้ายสีดำบนพื้นสีขาว', face: 'front', x: 0.625, y: 0.417 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.477, y: 0.358 },
      { title: 'ขอบแขน', desc: 'ขอบแขนทอลายร่องเรียบ กระชับต้นแขน', face: 'front', x: 0.87, y: 0.505 }
    ],
    'den-caro-trang': [
      { title: 'ปกเสื้อสก๊อต', desc: 'ปกเชิ้ตทอลายสก๊อตดำขาว ขอบปกสีขาวเด่นบนพื้นสีดำ', face: 'front', x: 0.567, y: 0.125 },
      { title: 'โลโก้ปัก', desc: 'พวงหรีดลอเรลปักสีครีมบนพื้นสีดำ', face: 'front', x: 0.62, y: 0.29 },
      { title: 'สาบเสื้อ', desc: 'สาบสั้น กระดุมสองเม็ด เรียบง่ายไม่รุงรัง', face: 'front', x: 0.5, y: 0.25 },
      { title: 'ขอบแขน', desc: 'ขอบแขนทอลายร่องเรียบ กระชับต้นแขน', face: 'front', x: 0.85, y: 0.37 }
    ]
  };

  // Ảnh hero: dùng ảnh người mẫu (ảnh thứ 4 của thư viện); mẫu chưa có ảnh người mẫu dùng ảnh mặt trước
  var HERO = {
    'den': { slug: 'den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีดำขลิบลายแดงขาว' },
    'navy': { slug: 'navy-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีกรมท่าขลิบลายขาวและเทาอมน้ำเงิน' },
    'trang': { slug: 'trang-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีขาวขลิบลายแดงเลือดหมูและฟ้าอ่อน' },
    'den-vien-trang': { slug: 'den-vien-trang-mat-truoc', alt: 'เสื้อโปโลชายสีดำขลิบลายขาว ด้านหน้า' },
    'den-caro': { slug: 'den-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีดำปกสก๊อตเหลืองและขาว' },
    'navy-caro': { slug: 'navy-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีกรมท่าปกสก๊อตเขียวและแดง' },
    'trang-caro': { slug: 'trang-caro-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีขาวปกสก๊อตเขียวและแดง' },
    'trang-vien-den': { slug: 'trang-vien-den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีขาวขลิบลายดำ' },
    'trang-caro-logo-do': { slug: 'trang-caro-logo-do-nguoi-mau', alt: 'นายแบบสวมหมวกและเสื้อโปโลสีขาวปกสก๊อตเขียว โลโก้ปักแดงเลือดหมู' },
    'trang-caro-den': { slug: 'trang-caro-den-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีขาวปกสก๊อตดำขาว' },
    'den-caro-trang': { slug: 'den-caro-trang-nguoi-mau', alt: 'นายแบบสวมเสื้อโปโลสีดำปกสก๊อตดำขาว' }
  };

  var TIER_LABELS = { 1: 'ซื้อเดี่ยว 1 ตัว', 2: 'คอมโบ 2 ตัว', 3: 'คอมโบ 3 ตัว แถมหมวก' };

  // color/size/qty = mẫu đang chọn; cart = các dòng khách đã bấm "เพิ่มลงในคำสั่งซื้อ"
  var state = { color: 'den', idx: 0, size: 'M', qty: 1, cart: [] };

  /* ---------- Tiện ích ---------- */
  function fmt(n) {
    return '฿' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function pct(price, old) {
    return price > 0 && old > price ? '-' + Math.round((1 - price / old) * 100) + '%' : '-[X]%';
  }
  function setText(sel, text) {
    $$(sel).forEach(function (el) { el.textContent = text; });
  }
  function srcset(slug, widths) {
    return widths.map(function (w) { return IMG + 'polo-' + slug + '-' + w + '.webp ' + w + 'w'; }).join(', ');
  }

  /* ---------- Giá theo gói (đọc từ HTML: data-price / data-old trên .tier) ---------- */
  var tiers = {};
  $$('.tier[data-qty]').forEach(function (el) {
    tiers[el.getAttribute('data-qty')] = {
      price: Number(el.getAttribute('data-price')) || 0,
      old: Number(el.getAttribute('data-old')) || 0
    };
  });
  // Cập nhật huy hiệu % của các gói có giá thật
  $$('.tier[data-qty]').forEach(function (el) {
    var t = tiers[el.getAttribute('data-qty')];
    var badge = $('[data-tier-badge]', el);
    var now = $('.tier__now', el);
    if (t.price > 0) {
      if (badge) badge.innerHTML = '<span class="sr-only">ลด </span>' + pct(t.price, t.old);
      if (now) now.innerHTML = '<span class="sr-only">ราคา </span>' + fmt(t.price);
    }
  });

  /* ---------- Render ---------- */
  var mainImg = $('#gallery-main');
  var thumbsWrap = $('#gallery-thumbs');
  var heroImg = $('#hero-img');

  function renderHero() {
    if (!heroImg) return;
    var h = HERO[state.color];
    heroImg.src = IMG + 'polo-' + h.slug + '-720.webp';
    heroImg.srcset = srcset(h.slug, [480, 720, 1080]);
    heroImg.alt = h.alt;
  }

  function renderGallery() {
    if (!mainImg || !thumbsWrap) return;
    var v = VARIANTS[state.color];
    var idx = Math.min(state.idx, v.images.length - 1);
    var cur = v.images[idx];
    mainImg.src = IMG + 'polo-' + cur.slug + '-720.webp';
    mainImg.srcset = srcset(cur.slug, [480, 720, 1080]);
    mainImg.alt = cur.alt;

    $$('.thumb', thumbsWrap).forEach(function (btn, i) {
      var im = v.images[i];
      if (!im) { btn.hidden = true; return; }
      btn.hidden = false;
      btn.setAttribute('aria-label', im.alt);
      btn.setAttribute('aria-pressed', String(i === idx));
      $('img', btn).src = IMG + 'polo-' + im.slug + '-thumb.webp';
    });
    renderSwipe();
  }

  /* Điện thoại: khung vuốt ngang (scroll-snap) thay cho dải ảnh nhỏ */
  var gallery = $('.gallery');
  var track = $('#gallery-track');
  var countEl = $('#gallery-count');
  var swipeColor = null;

  function updateCount() {
    if (!track || !countEl) return;
    var n = track.children.length;
    var i = Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / (track.clientWidth || 1))));
    countEl.textContent = (i + 1) + '/' + n;
    return i;
  }

  function renderSwipe() {
    if (!track) return;
    var v = VARIANTS[state.color];
    if (swipeColor !== state.color) {
      swipeColor = state.color;
      track.textContent = '';
      v.images.forEach(function (im) {
        var img = document.createElement('img');
        img.className = 'gallery__slide';
        img.src = IMG + 'polo-' + im.slug + '-720.webp';
        img.srcset = srcset(im.slug, [480, 720, 1080]);
        img.sizes = 'calc(100vw - 48px)';
        img.width = 720; img.height = 900;
        img.loading = 'lazy'; img.decoding = 'async';
        img.alt = im.alt;
        track.appendChild(img);
      });
    }
    track.scrollLeft = (track.clientWidth || 0) * Math.min(state.idx, v.images.length - 1);
    updateCount();
  }

  if (track) {
    var swipeRaf = 0;
    track.addEventListener('scroll', function () {
      if (swipeRaf) return;
      swipeRaf = requestAnimationFrame(function () {
        swipeRaf = 0;
        if (!track.clientWidth) return;
        var i = updateCount();
        if (i !== undefined) state.idx = i;
      });
    }, { passive: true });
    if (gallery) gallery.classList.add('has-swipe');
  }

  /* ---------- Đơn hàng nhiều mẫu (giỏ) ---------- */
  var MAX_TOTAL = 20;
  // Những gì sẽ được đặt: các dòng trong giỏ; giỏ trống thì là mẫu đang chọn (đặt nhanh 1 mẫu)
  function lines() {
    return state.cart.length ? state.cart : [{ color: state.color, size: state.size, qty: state.qty }];
  }
  function sumQty(list) { return list.reduce(function (s, it) { return s + it.qty; }, 0); }
  function totalQty() { return sumQty(lines()); }
  // Tổng tiền theo gói: ghép combo 3 trước, phần dư dùng combo 2 / lẻ (rẻ nhất cho khách)
  function priceFor(n, key) {
    var sum = 0;
    [3, 2, 1].forEach(function (k) {
      var t = tiers[k];
      if (!t) return;
      while (n >= k) { sum += t[key]; n -= k; }
    });
    return sum;
  }
  function orderItems() {
    return lines().map(function (it) {
      var v = VARIANTS[it.color];
      return { sku: v.sku, color: v.label, size: it.size, quantity: it.qty };
    });
  }
  /* ---------- Meta Pixel (mã gốc + PageView nằm trong <head> của index.html) ----------
   * Chỉ gửi 1 sự kiện chuyển đổi: Purchase, khi khách gửi form và server báo đã nhận đơn (xem phần gửi form). */
  function pixelTrack(ev, data, opts) {
    if (typeof window.fbq !== 'function') return;
    try { window.fbq('track', ev, data, opts); } catch (e) { /* pixel lỗi không được làm hỏng trang */ }
  }
  // Dữ liệu sản phẩm theo chuẩn Meta cho 1 danh sách dòng {color, size, qty}
  function pixelData(list) {
    var n = sumQty(list);
    return {
      content_type: 'product',
      content_ids: list.map(function (it) { return VARIANTS[it.color].sku; }),
      contents: list.map(function (it) { return { id: VARIANTS[it.color].sku, quantity: it.qty }; }),
      num_items: n,
      value: priceFor(n, 'price'),
      currency: 'THB'
    };
  }

  // "ดำ, ขลิบแดงและขาว" → tên "ดำ", mô tả "ขลิบแดงและขาว"
  function nameParts(key) {
    var parts = VARIANTS[key].label.split(', ');
    var desc = parts.slice(1).join(', ');
    return { name: parts[0], desc: desc.charAt(0).toUpperCase() + desc.slice(1) };
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  var cartFlash = -1; // dòng vừa thêm/cập nhật: tô sáng một nhịp
  function renderCart() {
    var list = $('#cart-list');
    if (!list) return;
    var cartQty = sumQty(state.cart);
    list.textContent = '';
    state.cart.forEach(function (it, i) {
      var n = nameParts(it.color);
      var li = el('li', 'cart__row' + (i === cartFlash ? ' is-new' : ''));
      var img = el('img', 'cart__img');
      img.src = IMG + 'polo-' + it.color + '-mat-truoc-480.webp';
      img.width = 480; img.height = 600; img.alt = ''; img.decoding = 'async';
      var info = el('div', 'cart__info');
      info.appendChild(el('strong', '', n.name));
      info.appendChild(el('span', '', n.desc));
      var size = el('span', 'cart__size', 'ไซซ์ ' + it.size);
      var step = el('div', 'cart__step');
      step.setAttribute('role', 'group');
      step.setAttribute('aria-label', 'จำนวน ' + n.name + ' ไซซ์ ' + it.size);
      var minus = el('button', '', '−');
      minus.type = 'button';
      minus.setAttribute('aria-label', 'ลด 1 ตัว');
      minus.disabled = it.qty <= 1;
      minus.addEventListener('click', function () { if (it.qty > 1) { it.qty--; render(); focusCart(i, 0); } });
      var out = el('output', 'tnum', String(it.qty));
      out.setAttribute('aria-live', 'polite');
      var plus = el('button', '', '+');
      plus.type = 'button';
      plus.setAttribute('aria-label', 'เพิ่ม 1 ตัว');
      plus.disabled = cartQty >= MAX_TOTAL;
      plus.addEventListener('click', function () {
        if (sumQty(state.cart) < MAX_TOTAL) { it.qty++; render(); focusCart(i, 1); }
      });
      step.appendChild(minus); step.appendChild(out); step.appendChild(plus);
      var rm = el('button', 'cart__rm', '×');
      rm.type = 'button';
      rm.setAttribute('aria-label', 'ลบ ' + VARIANTS[it.color].label + ' ไซซ์ ' + it.size + ' ออกจากคำสั่งซื้อ');
      rm.addEventListener('click', function () {
        state.cart.splice(i, 1);
        render();
        announce('ลบออกแล้ว: ' + n.name + ' ไซซ์ ' + it.size + ' จากคำสั่งซื้อ');
        var add = $('#cart-add');
        if (add) add.focus();
      });
      li.appendChild(img); li.appendChild(info); li.appendChild(rm); li.appendChild(size); li.appendChild(step);
      list.appendChild(li);
    });
    cartFlash = -1;
    var empty = !state.cart.length;
    $('#cart-empty').hidden = !empty;
    $('#cart-total').hidden = empty;
    setText('[data-cart-count]', empty ? '' : ' (' + cartQty + ' ตัว)');
    setText('[data-cart-qty]', cartQty + ' ตัว');
    setText('[data-sel-out]', VARIANTS[state.color].label + ' · ไซซ์ ' + state.size + ' · ' + state.qty + ' ตัว');

    var ls = lines();
    setText('[data-order-brief]', ls.length === 1
      ? VARIANTS[ls[0].color].short + ' ไซซ์ ' + ls[0].size + ' × ' + ls[0].qty
      : ls.length + ' แบบ, ' + sumQty(ls) + ' ตัว');
    $$('[data-summary-lines]').forEach(function (ul) {
      ul.textContent = '';
      ls.forEach(function (it) {
        ul.appendChild(el('li', '', VARIANTS[it.color].short + ' ไซซ์ ' + it.size + ' × ' + it.qty));
      });
    });
  }
  // Giữ focus ở nút −/+ sau khi vẽ lại giỏ
  function focusCart(i, which) {
    var row = $$('#cart-list .cart__row')[i];
    var b = row && $$('.cart__step button', row)[which];
    if (b && !b.disabled) b.focus();
    else if (row) $('.cart__rm', row).focus();
  }
  function announce(msg) {
    var live = $('#cart-live');
    if (live) live.textContent = msg;
  }

  function renderOrder() {
    var v = VARIANTS[state.color];
    var n = totalQty();
    var price = priceFor(n, 'price');
    var old = priceFor(n, 'old');
    var priceText = price > 0 ? fmt(price) : '[ราคา]';
    var oldText = old > 0 ? fmt(old) : '[ราคาเดิม]';

    setText('[data-tier-label]', TIER_LABELS[n] || (n + ' ตัว แถมหมวก'));
    setText('[data-tier-price]', priceText);
    setText('[data-tier-old]', oldText);
    setText('[data-summary-badge]', pct(price, old));

    var sImg = $('#summary-img');
    if (sImg) sImg.src = IMG + 'polo-' + VARIANTS[lines()[0].color].images[0].slug + '-480.webp';
  }

  /* Tab chọn dòng áo: mở nhóm chứa màu đang chọn (khi màu đổi); bấm tab để xem nhóm kia */
  var tabsLastColor = null;
  function showTab(box, key) {
    $$('.swatch-tab', box).forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-tab') === key)); });
    $$('.swatch-group', box).forEach(function (g) { g.hidden = g.getAttribute('data-group') !== key; });
  }
  function syncTabs() {
    if (tabsLastColor === state.color) return;
    tabsLastColor = state.color;
    $$('[data-tabs]').forEach(function (box) {
      var btn = $('.js-color[data-color="' + state.color + '"]', box);
      var g = btn && btn.closest('.swatch-group');
      if (g) showTab(box, g.getAttribute('data-group'));
    });
  }
  $$('[data-tabs]').forEach(function (box) {
    var bar = $('.swatch-tabs', box);
    if (bar) bar.hidden = false;
    $$('.swatch-tab', box).forEach(function (t) {
      t.addEventListener('click', function () { showTab(box, t.getAttribute('data-tab')); });
    });
  });
  syncTabs();
  renderSwipe();

  function render() {
    var v = VARIANTS[state.color];
    syncTabs();

    $$('.js-color').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-color') === state.color)); });
    $$('[data-pick-color]').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-pick-color') === state.color); });
    $$('.js-size').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-size') === state.size)); });
    $$('.js-qty').forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-qty')) === state.qty)); });

    setText('[data-color-label]', v.label);
    setText('[data-sku]', v.sku);
    setText('[data-color-short]', v.short);
    setText('[data-size-out]', state.size);
    renderBuyers();

    renderCart();
    var form = $('#order-form');
    if (form) {
      var first = lines()[0];
      form.elements.color.value = VARIANTS[first.color].label;
      form.elements.size.value = first.size;
      form.elements.quantity.value = String(totalQty());
      form.elements.items.value = JSON.stringify(orderItems());
    }
    renderOrder();
    saveDraft();
  }

  /* ---------- Sự kiện ---------- */
  // Thêm mẫu đang chọn vào đơn; trùng mẫu + size thì cộng dồn số lượng
  function addSelection() {
    var room = MAX_TOTAL - sumQty(state.cart);
    var qty = Math.min(state.qty, room);
    if (qty < 1) return false;
    var idx = -1;
    state.cart.forEach(function (it, i) { if (it.color === state.color && it.size === state.size) idx = i; });
    if (idx === -1) {
      state.cart.push({ color: state.color, size: state.size, qty: qty });
      idx = state.cart.length - 1;
    } else {
      state.cart[idx].qty += qty;
    }
    cartFlash = idx;
    return true;
  }
  var cartAdd = $('#cart-add');
  if (cartAdd) {
    var addTimer = 0;
    cartAdd.addEventListener('click', function () {
      var statusBox = $('#form-status');
      if (!addSelection()) {
        if (statusBox) {
          statusBox.textContent = 'สั่งได้สูงสุด ' + MAX_TOTAL + ' ตัวต่อคำสั่งซื้อ หากต้องการมากกว่านี้ โปรดติดต่อร้านทาง LINE หรือโทรศัพท์';
          statusBox.hidden = false;
        }
        return;
      }
      if (statusBox) statusBox.hidden = true;
      var added = VARIANTS[state.color].label + ' ไซซ์ ' + state.size + ' × ' + state.qty;
      state.qty = 1;
      render();
      announce('เพิ่มแล้ว: ' + added + ' ลงในคำสั่งซื้อ คำสั่งซื้อมี ' + sumQty(state.cart) + ' ตัว.');
      var main = $('.cart-add__main', cartAdd);
      main.textContent = '✓ เพิ่มลงในคำสั่งซื้อแล้ว';
      cartAdd.classList.add('is-done');
      clearTimeout(addTimer);
      addTimer = setTimeout(function () {
        main.textContent = '+ เพิ่มลงในคำสั่งซื้อ';
        cartAdd.classList.remove('is-done');
      }, 1400);
    });
  }
  $$('.js-color').forEach(function (b) {
    b.addEventListener('click', function () {
      state.color = b.getAttribute('data-color');
      state.idx = 0;
      render();
      renderHero();
      renderGallery();
      renderViewer();
    });
  });
  $$('[data-pick-color]').forEach(function (a) {
    a.addEventListener('click', function () {
      state.color = a.getAttribute('data-pick-color');
      state.idx = 0;
      render();
      renderHero();
      renderGallery();
      renderViewer();
    });
  });
  $$('.js-size').forEach(function (b) {
    b.addEventListener('click', function () { state.size = b.getAttribute('data-size'); render(); });
  });
  $$('.js-qty').forEach(function (b) {
    b.addEventListener('click', function () { state.qty = Number(b.getAttribute('data-qty')); render(); });
  });
  $$('[data-pick-qty]').forEach(function (a) {
    a.addEventListener('click', function () { state.qty = Number(a.getAttribute('data-pick-qty')); render(); });
  });
  if (thumbsWrap) {
    thumbsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.thumb');
      if (!btn) return;
      state.idx = Number(btn.getAttribute('data-index')) || 0;
      renderGallery();
    });
  }

  /* ---------- Xem áo: xoay 3D (kéo ngang) + kính lúp ---------- */
  var stage = $('#viewer-stage');
  var card = $('#viewer-card');
  var faceEl = { front: $('#viewer-front'), back: $('#viewer-back') };
  var loupe = $('#loupe');
  var hint = $('#viewer-hint');
  var live = $('#viewer-live');
  var detailBtns = $$('.detail');
  var detailCap = $('#detail-cap');
  var flipBtn = $('[data-flip]');
  var rotateBtn = $('[data-mode="rotate"]');
  var inspectLead = $('#inspect-lead');
  var LEAD_DEFAULT = inspectLead ? inspectLead.textContent.replace(/\s+/g, ' ').trim() : '';
  var LEAD_FLAT = 'เลื่อนเมาส์หรือแตะที่เสื้อเพื่อส่อง หรือกดที่รายละเอียดเพื่อให้แว่นขยายซูมตรงจุดนั้น';
  var STAGE_LABEL = stage ? stage.getAttribute('aria-label') : '';
  var wasFlat = false;
  var CAP_DEFAULT = 'แตะที่รายละเอียดเพื่อซูมตรงจุดนั้น';
  function setCap(t) { if (detailCap) detailCap.textContent = t || CAP_DEFAULT; }
  var ZOOM = 2.2;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var view = { mode: 'rotate', angle: 0, face: 'front', pin: null, touched: false, drag: null };

  function parity(angle) { return ((Math.round(angle / 180) % 2) + 2) % 2; }

  function setAngle(a, animate) {
    card.style.transition = animate && !reduceMotion ? 'transform .6s cubic-bezier(.2, .8, .2, 1)' : 'none';
    card.style.transform = 'rotateY(' + a + 'deg)';
    view.angle = a;
    stage.style.setProperty('--cos', Math.abs(Math.cos(a * Math.PI / 180)).toFixed(3));
  }
  function syncFaceButtons() {
    $$('[data-face]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-face') === view.face)); });
    if (flipBtn) flipBtn.setAttribute('aria-pressed', String(view.face === 'back'));
  }
  function clearActive() {
    detailBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    setCap('');
  }
  function hideLoupe() { loupe.hidden = true; }

  function isFlat() { return !!VARIANTS[state.color].flat; }
  function zoomUrl(face) {
    return IMG + 'polo-' + VARIANTS[state.color].images[face === 'front' || isFlat() ? 0 : 1].slug + '-zoom.webp';
  }
  function warmZoom(face) {
    // tải trước ảnh nét để kính lúp không bị nhòe lúc mới bật
    var im = new Image();
    im.src = zoomUrl(face);
  }

  function placeLoupe(px, py, lifted) {
    var r = stage.getBoundingClientRect();
    loupe.hidden = false;
    var d = loupe.offsetWidth;
    px = Math.max(0, Math.min(r.width, px));
    py = Math.max(0, Math.min(r.height, py));
    // Lớp trên: ảnh riêng 1620px đã xử lý để soi nét; lớp dưới: ảnh 1080 hiện ngay trong lúc ảnh lớn còn tải
    var base = faceEl[view.face];
    var size = (r.width * ZOOM) + 'px ' + (r.height * ZOOM) + 'px';
    var pos = (d / 2 - px * ZOOM) + 'px ' + (d / 2 - py * ZOOM) + 'px';
    loupe.style.backgroundImage = 'url("' + zoomUrl(view.face) + '"), url("' + (base.currentSrc || base.src) + '")';
    loupe.style.backgroundSize = size + ', ' + size;
    loupe.style.backgroundPosition = pos + ', ' + pos;
    // trên màn hình cảm ứng, đặt kính lúp phía trên ngón tay để không bị che
    loupe.style.transform = 'translate(' + (px - d / 2) + 'px, ' + (py - d / 2 - (lifted ? d * 0.75 : 0)) + 'px)';
  }
  function pointerPos(e) {
    var r = stage.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  function placePin() {
    if (view.mode !== 'loupe' || !view.pin) { if (view.mode !== 'loupe' || !view.pin) hideLoupe(); return; }
    var r = stage.getBoundingClientRect();
    placeLoupe(view.pin.x * r.width, view.pin.y * r.height, false);
  }

  function setFace(f, animate) {
    var k = Math.round(view.angle / 180);
    if (((k % 2) + 2) % 2 !== (f === 'back' ? 1 : 0)) k += 1;
    var changed = view.face !== f || Math.abs(view.angle - k * 180) > 0.5;
    view.face = f;
    syncFaceButtons();
    setAngle(k * 180, animate);
    if (live) live.textContent = f === 'back' ? 'กำลังดูด้านหลัง' : 'กำลังดูด้านหน้า';
    hideLoupe(); // chỉ hiện kính lúp khi áo đã dừng hẳn
    if (animate && !reduceMotion && changed) setTimeout(placePin, 640); else placePin();
  }

  function applyMode(m) {
    view.mode = m;
    stage.classList.toggle('mode-loupe', m === 'loupe');
    $$('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
    if (hint) hint.textContent = m === 'loupe' ? 'เลื่อนเมาส์ หรือแตะแล้วลากเพื่อส่อง' : 'ลากแนวนอนเพื่อหมุนเสื้อ';
  }
  function setMode(m) {
    applyMode(m);
    if (m === 'loupe') { warmZoom('front'); if (!isFlat()) warmZoom('back'); setFace(parity(view.angle) ? 'back' : 'front', true); } else hideLoupe();
  }

  function pickDetail(i) {
    var d = (DETAILS[state.color] || [])[i];
    if (!d) return;
    detailBtns.forEach(function (b, n) { b.setAttribute('aria-pressed', String(n === i)); });
    setCap(d.desc);
    view.pin = { x: d.x, y: d.y };
    view.touched = true;
    if (hint) hint.classList.add('is-gone');
    applyMode('loupe');
    warmZoom(d.face);
    setFace(d.face, true);
    var r = stage.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) {
      stage.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function renderViewer() {
    var v = VARIANTS[state.color];
    var ds = DETAILS[state.color] || [];
    faceEl.front.src = IMG + 'polo-' + v.images[0].slug + '-1080.webp';
    faceEl.front.alt = v.images[0].alt;
    var flat = !!v.flat;
    var backIm = v.images[flat ? 0 : 1];
    faceEl.back.src = IMG + 'polo-' + backIm.slug + '-1080.webp';
    faceEl.back.alt = backIm.alt;
    // Mẫu chưa có ảnh mặt sau: không xoay / lật được, mở sẵn kính lúp trên mặt trước
    stage.classList.toggle('is-flat', flat);
    if (rotateBtn) rotateBtn.hidden = flat;
    if (flipBtn) flipBtn.hidden = flat;
    if (inspectLead) inspectLead.textContent = flat ? LEAD_FLAT : LEAD_DEFAULT;
    stage.setAttribute('aria-label', flat ? 'ดูเสื้อ: เลื่อนเมาส์หรือแตะแล้วลากเพื่อส่องรายละเอียดด้วยแว่นขยาย' : STAGE_LABEL);
    if (flat) applyMode('loupe');
    else if (wasFlat) applyMode('rotate');
    wasFlat = flat;
    detailBtns.forEach(function (b, i) {
      var d = ds[i];
      if (!d) { b.hidden = true; return; }
      b.hidden = false;
      $('strong', b).textContent = d.title;
      $('span', b).textContent = d.desc;
    });
    view.pin = null;
    clearActive();
    hideLoupe();
    view.face = 'front';
    syncFaceButtons();
    setAngle(0, false);
  }

  if (stage && card && loupe) {
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.viewer__rail')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      view.touched = true;
      if (hint) hint.classList.add('is-gone');
      if (view.mode === 'loupe') {
        if (e.pointerType !== 'mouse') {
          stage.setPointerCapture(e.pointerId);
          view.pin = null;
          clearActive();
          var p = pointerPos(e);
          placeLoupe(p[0], p[1], true);
        }
        return;
      }
      view.drag = { id: e.pointerId, x: e.clientX, a: view.angle, lx: e.clientX, lt: e.timeStamp, v: 0 };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-dragging');
    });

    stage.addEventListener('pointermove', function (e) {
      if (view.mode === 'loupe') {
        if (e.pointerType === 'mouse') {
          var p = pointerPos(e);
          placeLoupe(p[0], p[1], false);
        } else if (e.buttons) {
          var q = pointerPos(e);
          placeLoupe(q[0], q[1], true);
        }
        return;
      }
      var d = view.drag;
      if (!d || d.id !== e.pointerId) return;
      var dt = Math.max(1, e.timeStamp - d.lt);
      d.v = (e.clientX - d.lx) / dt;
      d.lx = e.clientX;
      d.lt = e.timeStamp;
      setAngle(d.a + (e.clientX - d.x) * 0.45, false);
    });

    var endDrag = function (e) {
      var d = view.drag;
      if (!d || d.id !== e.pointerId) return;
      view.drag = null;
      stage.classList.remove('is-dragging');
      // thả tay: trượt tiếp theo đà kéo rồi dừng đúng mặt trước hoặc mặt sau
      // (đà bị giới hạn, và bỏ qua nếu tay đã dừng một lúc trước khi thả, để kéo nhanh không bị xoay quá đà)
      var momentum = e.timeStamp - d.lt > 80 ? 0 : Math.max(-60, Math.min(60, d.v * 40));
      var target = Math.round((view.angle + momentum) / 180) * 180;
      view.face = parity(target) ? 'back' : 'front';
      view.pin = null;
      clearActive();
      syncFaceButtons();
      setAngle(target, true);
      if (live) live.textContent = view.face === 'back' ? 'กำลังดูด้านหลัง' : 'กำลังดูด้านหน้า';
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', function (e) {
      if (view.mode === 'loupe' && e.pointerType === 'mouse') placePin();
    });
    stage.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (isFlat()) return;
      e.preventDefault();
      view.touched = true;
      view.pin = null;
      clearActive();
      setFace(view.face === 'front' ? 'back' : 'front', true);
    });

    $$('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
    });
    $$('[data-face]').forEach(function (b) {
      b.addEventListener('click', function () {
        view.pin = null;
        clearActive();
        setFace(b.getAttribute('data-face'), true);
      });
    });
    if (flipBtn) {
      flipBtn.addEventListener('click', function () {
        view.touched = true;
        if (hint) hint.classList.add('is-gone');
        view.pin = null;
        clearActive();
        setFace(view.face === 'front' ? 'back' : 'front', true);
      });
    }
    detailBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { pickDetail(i); });
    });
    window.addEventListener('resize', function () { if (view.mode === 'loupe' && view.pin) placePin(); });

    // Gợi ý lần đầu: áo nghiêng nhẹ rồi trở lại, báo cho khách biết có thể kéo để xoay
    if ('IntersectionObserver' in window && !reduceMotion) {
      var nudged = false;
      new IntersectionObserver(function (entries, obs) {
        if (nudged || !entries[0].isIntersecting) return;
        nudged = true;
        obs.disconnect();
        setTimeout(function () {
          if (view.touched || isFlat()) return;
          setAngle(26, true);
          setTimeout(function () { if (!view.touched) setAngle(0, true); }, 750);
        }, 400);
      }, { threshold: 0.6 }).observe(stage);
    }
  }

  /* ---------- Thanh đặt hàng dính đáy (mobile): luôn hiện, chỉ ẩn khi form đặt hàng đang trong màn hình ---------- */
  var buybar = $('#buybar');
  var secOrder = $('#dat-hang');
  if (buybar && secOrder) {
    var ticking = false;
    var updateBuybar = function () {
      ticking = false;
      var r = secOrder.getBoundingClientRect();
      var vh = window.innerHeight;
      buybar.classList.toggle('is-on', !(r.top < vh * 0.85 && r.bottom > 0));
    };
    var requestUpdate = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateBuybar); }
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateBuybar();
  }

  /* ---------- Dòng "đã mua": tên khách thật theo từng màu (BUYERS) + số người còn lại ---------- */
  var buyersOthers = Number(($('#main') && $('#main').getAttribute('data-buyers-others')) || 0);
  function renderBuyers() {
    var names = (BUYERS[state.color] || []).slice(0, 4);
    // Mẫu chưa có tên khách thật: ẩn dòng này, không để tên khách của màu khác
    $$('[data-buyers-line]').forEach(function (el) { el.hidden = !names.length; });
    if (!names.length) return;
    $$('[data-buyers-line]').forEach(function (el) {
      var av = document.createElement('span');
      av.className = 'buyers__avatars';
      av.setAttribute('aria-hidden', 'true');
      names.forEach(function (n) {
        var i = document.createElement('i');
        i.textContent = n.charAt(0).toUpperCase();
        av.appendChild(i);
      });
      var tx = document.createElement('span');
      tx.className = 'buyers__text';
      var strong = document.createElement('strong');
      strong.textContent = names.join(', ');
      tx.appendChild(strong);
      tx.appendChild(document.createTextNode(buyersOthers > 0 ? ' และอีก ' + buyersOthers + ' คนซื้อแล้ว' : ' ซื้อแล้ว'));
      el.textContent = '';
      el.appendChild(av);
      el.appendChild(tx);
    });
  }
  renderBuyers(); // hiện tên đúng theo state.color ('den') ngay từ lần tải đầu, không chờ người dùng đổi màu

  /* ---------- Video: nút phát lớn (chỉ hiện khi có JS) ---------- */
  var vid = $('#proof-video');
  var vbtn = $('#video-play');
  if (vid && vbtn) {
    vbtn.hidden = false;
    vbtn.addEventListener('click', function () {
      var p = vid.play();
      if (p && p.catch) p.catch(function () { vbtn.hidden = false; });
    });
    vid.addEventListener('play', function () { vbtn.hidden = true; });
    vid.addEventListener('ended', function () { vbtn.hidden = false; });
  }

  /* ---------- Đếm ngược Flash Sale ---------- */
  var main = $('#main');
  var startMs = Date.parse(((main && main.getAttribute('data-sale-start')) || '') + 'T00:00:00+07:00');
  var days = Number(main && main.getAttribute('data-sale-days')) || 30;
  var cdEls = $$('[data-countdown]');
  var leadEls = $$('[data-countdown-lead]');

  function p2(n) { return String(n).padStart(2, '0'); }

  // Trong thời gian sale: đếm giờ:phút:giây lặp lại theo chu kỳ cố định 2 giờ 15 phút (135 phút),
  // hết vòng thì tự lặp lại từ đầu. Mốc chia theo epoch nên mọi người xem trang đều thấy cùng một nhịp.
  var cdWindow = 135 * 60;

  function tickCountdown() {
    if (isNaN(startMs)) return false;
    var endMs = startMs + days * 86400000;
    var now = Date.now();
    var target = now < startMs ? startMs : endMs;
    var diff = Math.floor((target - now) / 1000);
    var lead, value;
    if (diff <= 0) {
      lead = 'โปรโมชันสิ้นสุดแล้ว';
      value = '';
    } else if (now < startMs) {
      var d = Math.floor(diff / 86400);
      var h = Math.floor((diff % 86400) / 3600);
      var m = Math.floor((diff % 3600) / 60);
      lead = 'เริ่มขายในอีก';
      value = (d > 0 ? d + ' วัน ' : '') + p2(h) + ':' + p2(m) + ':' + p2(diff % 60);
    } else {
      var secInWindow = Math.floor(now / 1000) % cdWindow;
      var left = Math.min(cdWindow - secInWindow, diff);
      lead = 'สิ้นสุดใน';
      value = p2(Math.floor(left / 3600)) + ':' + p2(Math.floor((left % 3600) / 60)) + ':' + p2(left % 60);
    }
    leadEls.forEach(function (el) { el.textContent = lead; });
    cdEls.forEach(function (el) { el.textContent = value; el.setAttribute('role', 'timer'); });
    return diff > 0;
  }

  if (cdEls.length) {
    // Ngày kết thúc hiển thị = giây cuối cùng của ngày thứ N (giờ Việt Nam)
    if (!isNaN(startMs)) {
      var ed = new Date(startMs + days * 86400000 - 1000 + 7 * 3600000);
      setText('[data-sale-end]', p2(ed.getUTCDate()) + '/' + p2(ed.getUTCMonth() + 1) + '/' + ed.getUTCFullYear());
    }
    if (tickCountdown()) {
      var timer = setInterval(function () { if (!tickCountdown()) clearInterval(timer); }, 1000);
    }
  }

  /* ---------- Form đặt hàng ---------- */
  var form = $('#order-form');
  var success = $('#order-success');
  var statusEl = $('#form-status');

  function showError(input, errId, bad) {
    var err = $('#' + errId);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (err) err.hidden = !bad;
    return bad;
  }

  function validate() {
    var f = form.elements;
    var phone = f.phone.value.replace(/[\s.\-]/g, '');
    var badName = showError(f.name, 'err-name', !f.name.value.trim());
    var badPhone = showError(f.phone, 'err-phone', !/^(0|\+?66)\d{8,9}$/.test(phone));
    var badAddr = showError(f.address, 'err-addr', !f.address.value.trim());
    if (badName) { f.name.focus(); return false; }
    if (badPhone) { f.phone.focus(); return false; }
    if (badAddr) { f.address.focus(); return false; }
    if (totalQty() > MAX_TOTAL) {
      statusEl.textContent = 'สั่งได้สูงสุด ' + MAX_TOTAL + ' ตัวต่อคำสั่งซื้อ โปรดลดจำนวนลง หรือติดต่อร้านทาง LINE หรือโทรศัพท์';
      statusEl.hidden = false;
      return false;
    }
    return true;
  }

  /* Bản nháp đơn: tải lại trang khi chưa gửi thì điền lại như cũ. Chỉ lưu trên máy khách, gửi xong là xoá. */
  var DRAFT_KEY = 'bg_th_order_draft';
  var DRAFT_TTL = 3 * 86400000;
  var DRAFT_FIELDS = { name: 100, phone: 20, address: 300, note: 500 };
  var SIZES = ['M', 'L', 'XL', '2XL'];
  var draftReady = false;

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* trình duyệt chặn lưu trữ */ }
  }
  function saveDraft() {
    if (!draftReady || !form) return;
    var d = { at: Date.now(), color: state.color, size: state.size, qty: state.qty, cart: state.cart };
    var touched = state.cart.length > 0 || state.color !== 'den' || state.size !== 'M' || state.qty !== 1;
    Object.keys(DRAFT_FIELDS).forEach(function (k) {
      d[k] = form.elements[k].value;
      if (d[k].trim()) touched = true;
    });
    if (!touched) { clearDraft(); return; }
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) { /* đầy bộ nhớ / bị chặn */ }
  }
  function loadDraft() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || !(Date.now() - d.at < DRAFT_TTL)) { clearDraft(); return false; }
    if (VARIANTS[d.color]) state.color = d.color;
    if (SIZES.indexOf(d.size) !== -1) state.size = d.size;
    if (d.qty >= 1 && d.qty <= 3) state.qty = d.qty;
    var room = MAX_TOTAL;
    state.cart = (Array.isArray(d.cart) ? d.cart : []).filter(function (it) {
      var ok = it && VARIANTS[it.color] && SIZES.indexOf(it.size) !== -1 && it.qty >= 1 && it.qty <= room;
      if (ok) room -= it.qty;
      return ok;
    }).slice(0, 10).map(function (it) { return { color: it.color, size: it.size, qty: it.qty }; });
    Object.keys(DRAFT_FIELDS).forEach(function (k) {
      if (typeof d[k] === 'string') form.elements[k].value = d[k].slice(0, DRAFT_FIELDS[k]);
    });
    return true;
  }

  function showSuccess() {
    clearDraft();
    setText('[data-out-name]', form.elements.name.value.trim());
    setText('[data-out-phone]', form.elements.phone.value.trim());
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  if (form && success) {
    ['name', 'phone', 'address'].forEach(function (n) {
      form.elements[n].addEventListener('input', function () {
        this.setAttribute('aria-invalid', 'false');
        var err = $('#err-' + (n === 'address' ? 'addr' : n));
        if (err) err.hidden = true;
      });
    });
    Object.keys(DRAFT_FIELDS).forEach(function (n) {
      form.elements[n].addEventListener('input', saveDraft);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (statusEl) statusEl.hidden = true;
      if (!validate()) return;
      if (!state.cart.length && addSelection()) render();

      // Ô bẫy spam bị điền → bỏ qua âm thầm
      if (form.elements.website.value) { showSuccess(); return; }

      var endpoint = form.getAttribute('action');
      if (!endpoint) {
        // Chưa gắn nơi nhận đơn: chỉ chạy thử giao diện. Xem README trước khi chạy thật.
        if (window.console) console.warn('[Blink Glow] Form chưa có action nên đơn KHÔNG được gửi đi. Xem README.');
        showSuccess();
        return;
      }

      var btn = $('button[type="submit"]', form);
      var payload = {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim(),
        sku: (VARIANTS[state.color] || {}).sku || '',
        color: form.elements.color.value,
        size: form.elements.size.value,
        quantity: totalQty(),
        items: orderItems(),
        note: form.elements.note.value.trim(),
        page: location.href,
        submittedAt: new Date().toISOString()
      };
      btn.disabled = true;
      var purchase = pixelData(lines());
      // eventID cố định cho đơn này: sau này gửi thêm từ server (Conversions API) thì Meta tự bỏ trùng
      var eventId = 'order-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        // Mã Purchase trong <body> (index.html): value = tổng tiền thật của đơn. Không có thì dùng bản đầy đủ.
        if (typeof window.trackPurchase === 'function') {
          try { window.trackPurchase(purchase.value); } catch (err) { /* pixel lỗi không làm hỏng trang */ }
        } else {
          pixelTrack('Purchase', purchase, { eventID: eventId });
        }
        showSuccess();
      }).catch(function () {
        if (statusEl) {
          statusEl.textContent = 'ส่งคำสั่งซื้อไม่สำเร็จ โปรดลองอีกครั้ง หรือติดต่อร้านทาง LINE หรือโทรศัพท์';
          statusEl.hidden = false;
        }
      }).then(function () { btn.disabled = false; });
    });

    var resetBtn = $('#order-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        state.qty = 1;
        state.cart = [];
        render();
        $$('[aria-invalid]', form).forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
        success.hidden = true;
        form.hidden = false;
        if (cartAdd) cartAdd.focus();
      });
    }
  }
  /* ---------- Bảng size (hộp thoại) ---------- */
  var sizeGuide = $('#size-guide');
  if (sizeGuide && typeof sizeGuide.showModal === 'function') {
    $$('[data-open-sizes]').forEach(function (b) {
      b.addEventListener('click', function () { sizeGuide.showModal(); });
    });
    $$('[data-close-sizes]').forEach(function (b) {
      b.addEventListener('click', function () { sizeGuide.close(); });
    });
    // Bấm ra ngoài hộp thoại (vào lớp nền) thì đóng
    sizeGuide.addEventListener('click', function (e) { if (e.target === sizeGuide) sizeGuide.close(); });
  } else {
    $$('[data-open-sizes]').forEach(function (b) { b.hidden = true; });
  }

  /* ---------- Xem lớn ảnh khách gửi trong đánh giá ---------- */
  var viewer = $('#photo-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var vImg = $('#photoview-img');
    var vList = [];
    var vIdx = 0;
    var showPhoto = function (i) {
      vIdx = (i + vList.length) % vList.length;
      var im = vList[vIdx];
      vImg.src = im.currentSrc || im.src;
      vImg.alt = im.alt;
      setText('#photoview-alt', im.alt);
      setText('#photoview-count', vList.length > 1 ? (vIdx + 1) + '/' + vList.length : '');
      $$('[data-photo-step]', viewer).forEach(function (b) { b.hidden = vList.length < 2; });
    };
    $$('.review__photos').forEach(function (box) {
      var imgs = $$('img', box);
      imgs.forEach(function (im, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'review__photo';
        b.setAttribute('aria-label', 'ดูภาพขยาย: ' + im.alt);
        im.parentNode.insertBefore(b, im);
        b.appendChild(im);
        b.addEventListener('click', function () {
          vList = imgs;
          showPhoto(i);
          viewer.showModal();
        });
      });
    });
    $$('[data-photo-step]', viewer).forEach(function (b) {
      b.addEventListener('click', function () { showPhoto(vIdx + Number(b.getAttribute('data-photo-step'))); });
    });
    $('[data-close-photo]', viewer).addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') showPhoto(vIdx - 1);
      if (e.key === 'ArrowRight') showPhoto(vIdx + 1);
    });
    // Vuốt ngang trên điện thoại để chuyển ảnh
    var touchX = null;
    viewer.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    viewer.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40 && vList.length > 1) showPhoto(vIdx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Khôi phục bản nháp đơn (chạy cuối, khi mọi phần đã sẵn sàng) ---------- */
  if (form && loadDraft()) {
    render();
    renderHero();
    renderGallery();
    renderViewer();
  }
  draftReady = true;
})();
