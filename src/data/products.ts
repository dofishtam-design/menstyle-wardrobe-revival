import aoSoMi from "@/assets/ao-so-mi-oxford.asset.json";
import aoThun from "@/assets/ao-thun-cotton.asset.json";
import aoBomber from "@/assets/ao-khoac-bomber.asset.json";
import aoLen from "@/assets/ao-len-merino.asset.json";
import quanJean from "@/assets/quan-jean-slim.asset.json";
import quanTay from "@/assets/quan-tay-au.asset.json";
import quanChino from "@/assets/quan-chino.asset.json";
import giaySneaker from "@/assets/giay-sneaker.asset.json";
import giayChelsea from "@/assets/giay-chelsea.asset.json";
import giayLoafer from "@/assets/giay-loafer.asset.json";
import thatLung from "@/assets/that-lung-da.asset.json";
import tuiDeoCheo from "@/assets/tui-deo-cheo.asset.json";
import muLuoiTrai from "@/assets/mu-luoi-trai.asset.json";
import catAo from "@/assets/cat-ao.asset.json";
import catQuan from "@/assets/cat-quan.asset.json";
import catGiay from "@/assets/cat-giay.asset.json";
import catPhuKien from "@/assets/cat-phu-kien.asset.json";

export type CategoryId = "ao" | "quan" | "giay" | "phu-kien";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  image: string;
}

export interface ProductColor {
  name: string;
  /** Mã màu hiển thị ô chọn màu. */
  swatch: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  /** Giá gốc, chỉ có khi sản phẩm đang giảm giá. */
  originalPrice?: number;
  image: string;
  summary: string;
  description: string;
  details: string[];
  material: string;
  sizes: string[];
  colors: ProductColor[];
  isNew: boolean;
  isBestSeller: boolean;
  /** Ngày lên kệ (ISO), dùng để sắp xếp "Mới nhất". */
  releasedAt: string;
}

export const categories: Category[] = [
  { id: "ao", name: "Áo", tagline: "Sơ mi, áo thun, áo khoác", image: catAo.url },
  { id: "quan", name: "Quần", tagline: "Jean, quần tây, chino", image: catQuan.url },
  { id: "giay", name: "Giày", tagline: "Sneaker, boot, loafer", image: catGiay.url },
  { id: "phu-kien", name: "Phụ kiện", tagline: "Thắt lưng, túi, mũ", image: catPhuKien.url },
];

const CLOTHING_SIZES = ["S", "M", "L", "XL"];
const SHOE_SIZES = ["39", "40", "41", "42", "43"];

const WHITE: ProductColor = { name: "Trắng", swatch: "#ffffff" };
const BLACK: ProductColor = { name: "Đen", swatch: "#141414" };
const GREY: ProductColor = { name: "Xám", swatch: "#8c8c8c" };
const LIGHT_GREY: ProductColor = { name: "Xám nhạt", swatch: "#cfcfcf" };
const CHARCOAL: ProductColor = { name: "Xám than", swatch: "#3d3d3d" };
const CREAM: ProductColor = { name: "Trắng kem", swatch: "#ece7da" };

export const products: Product[] = [
  {
    id: "p01",
    slug: "ao-so-mi-oxford-trang",
    name: "Áo Sơ Mi Oxford Cổ Button-Down",
    category: "ao",
    price: 590_000,
    image: aoSoMi.url,
    summary: "Sơ mi Oxford dày dặn, đứng form, mặc đi làm lẫn đi chơi.",
    description:
      "Chiếc sơ mi nền tảng của mọi tủ đồ nam. Vải Oxford dệt chéo từ 100% cotton cho bề mặt hơi sần đặc trưng, càng giặt càng mềm. Cổ button-down giữ nếp gọn gàng khi không thắt cà vạt, phom regular vừa vặn ở vai và ngực nhưng vẫn thoải mái khi vận động.",
    details: [
      "Cổ button-down, nẹp áo liền",
      "Túi ngực trái, đường may viền kép",
      "Gấu áo bo tròn, mặc sơ vin hoặc thả đều đẹp",
      "Giặt máy ở 30°C, ủi ở nhiệt độ trung bình",
    ],
    material: "100% cotton Oxford, 140 gsm",
    sizes: CLOTHING_SIZES,
    colors: [WHITE, LIGHT_GREY, BLACK],
    isNew: false,
    isBestSeller: true,
    releasedAt: "2026-08-12",
  },
  {
    id: "p02",
    slug: "ao-thun-cotton-premium-den",
    name: "Áo Thun Cotton Premium Cổ Tròn",
    category: "ao",
    price: 320_000,
    image: aoThun.url,
    summary: "Áo thun dày 240 gsm, không xù lông, giữ form sau nhiều lần giặt.",
    description:
      "Áo thun trơn làm từ cotton chải kỹ dày 240 gsm, đủ đứng form để mặc riêng và đủ mềm để mặc lót trong áo khoác. Cổ bo gân dệt dày chống giãn, vai hơi xuôi cho dáng mặc hiện đại. Vải đã được xử lý co rút trước khi may.",
    details: [
      "Cổ tròn bo gân 2 cm chống bai dão",
      "Phom relaxed, vai hơi xuôi",
      "Đường may vai có băng gia cố",
      "Giặt lộn trái, không dùng chất tẩy",
    ],
    material: "100% cotton chải kỹ, 240 gsm",
    sizes: CLOTHING_SIZES,
    colors: [BLACK, WHITE, GREY],
    isNew: false,
    isBestSeller: true,
    releasedAt: "2026-07-03",
  },
  {
    id: "p03",
    slug: "ao-khoac-bomber-xam-than",
    name: "Áo Khoác Bomber Xám Than",
    category: "ao",
    price: 1_190_000,
    originalPrice: 1_390_000,
    image: aoBomber.url,
    summary: "Bomber dáng gọn, lót mỏng, khoác quanh năm.",
    description:
      "Phiên bản tối giản của chiếc bomber kinh điển: bỏ mọi chi tiết thừa, giữ lại phom dáng gọn và chất vải dệt chéo có độ rủ. Lớp lót mỏng thoáng khí giúp áo phù hợp với thời tiết giao mùa, bo gân ở cổ, tay và gấu ôm vừa phải để giữ dáng.",
    details: [
      "Khóa kéo kim loại phủ đen mờ",
      "Hai túi sườn viền chìm, một túi trong",
      "Bo gân cổ, tay và gấu áo",
      "Giặt tay hoặc giặt khô",
    ],
    material: "Vải ngoài 65% polyester, 35% cotton · Lót 100% polyester",
    sizes: CLOTHING_SIZES,
    colors: [CHARCOAL, BLACK],
    isNew: true,
    isBestSeller: true,
    releasedAt: "2026-11-20",
  },
  {
    id: "p04",
    slug: "ao-len-merino-co-tron",
    name: "Áo Len Merino Cổ Tròn",
    category: "ao",
    price: 790_000,
    image: aoLen.url,
    summary: "Len merino sợi mảnh, ấm mà nhẹ, không gây ngứa.",
    description:
      "Dệt từ sợi merino mảnh, chiếc áo len này ấm vừa đủ cho phòng điều hòa và những ngày se lạnh mà không hề cồng kềnh. Bề mặt dệt trơn mịn, dễ phối với sơ mi bên trong hoặc khoác ngoài bằng blazer.",
    details: [
      "Cổ tròn, bo gân ở cổ, tay và gấu",
      "Phom regular, dài ngang hông",
      "Sợi len chống xù lông",
      "Giặt tay nước lạnh, phơi phẳng",
    ],
    material: "100% len merino, sợi 12 gauge",
    sizes: CLOTHING_SIZES,
    colors: [LIGHT_GREY, CHARCOAL, BLACK],
    isNew: true,
    isBestSeller: false,
    releasedAt: "2026-12-05",
  },
  {
    id: "p05",
    slug: "quan-jean-slim-fit-den",
    name: "Quần Jean Slim Fit Đen",
    category: "quan",
    price: 750_000,
    image: quanJean.url,
    summary: "Denim co giãn nhẹ, ống ôm vừa, màu đen bền.",
    description:
      "Quần jean đen phom slim ôm vừa phải từ đùi xuống gấu, không bó chật. Denim 12 oz pha 2% elastane cho độ co giãn thoải mái khi ngồi lâu. Vải được nhuộm hai lần để giữ màu đen sâu sau nhiều lần giặt.",
    details: [
      "Cạp vừa, cài cúc kim loại và khóa kéo",
      "Năm túi kiểu cổ điển",
      "Ống slim, gấu rộng 17 cm (size M)",
      "Giặt lộn trái với nước lạnh để giữ màu",
    ],
    material: "98% cotton, 2% elastane · Denim 12 oz",
    sizes: CLOTHING_SIZES,
    colors: [BLACK, CHARCOAL],
    isNew: false,
    isBestSeller: true,
    releasedAt: "2026-06-18",
  },
  {
    id: "p06",
    slug: "quan-tay-au-xam",
    name: "Quần Tây Âu Ống Đứng Xám",
    category: "quan",
    price: 690_000,
    image: quanTay.url,
    summary: "Quần tây ly sắc nét, ít nhăn, đứng dáng cả ngày.",
    description:
      "Quần tây ống đứng với đường ly là sẵn chạy dọc ống quần, giúp đôi chân trông dài và gọn hơn. Vải pha len có độ rủ đẹp, ít nhăn, phù hợp cho môi trường công sở. Cạp quần có lớp lót chống tuột áo sơ mi.",
    details: [
      "Cạp cài móc và cúc ẩn",
      "Hai túi chéo, hai túi sau có cúc",
      "Ly là sẵn, gấu để dư 4 cm để lên xuống",
      "Giặt khô hoặc giặt tay nhẹ",
    ],
    material: "70% polyester, 28% viscose, 2% elastane",
    sizes: CLOTHING_SIZES,
    colors: [GREY, CHARCOAL, BLACK],
    isNew: false,
    isBestSeller: false,
    releasedAt: "2026-09-02",
  },
  {
    id: "p07",
    slug: "quan-chino-trang-kem",
    name: "Quần Chino Ống Suông Trắng Kem",
    category: "quan",
    price: 620_000,
    image: quanChino.url,
    summary: "Chino cotton twill màu sáng, ống suông thoải mái.",
    description:
      "Một chiếc quần sáng màu để làm mới những bộ đồ tối. Cotton twill dệt chặt, bề mặt mịn, đủ dày để không lộ lót. Ống suông thẳng từ đùi xuống, mặc cùng sneaker trắng hoặc loafer đều hợp.",
    details: [
      "Cạp vừa, cài cúc và khóa kéo",
      "Hai túi chéo, hai túi sau viền chìm",
      "Ống suông, dài chấm mắt cá",
      "Giặt riêng với đồ sáng màu",
    ],
    material: "97% cotton twill, 3% elastane",
    sizes: CLOTHING_SIZES,
    colors: [CREAM, GREY, BLACK],
    isNew: true,
    isBestSeller: false,
    releasedAt: "2026-11-28",
  },
  {
    id: "p08",
    slug: "giay-sneaker-da-trang",
    name: "Giày Sneaker Da Trắng",
    category: "giay",
    price: 1_290_000,
    image: giaySneaker.url,
    summary: "Sneaker da trơn, đế khâu, đi cùng mọi bộ đồ.",
    description:
      "Đôi sneaker trắng không logo, làm từ da bò mặt trơn với lớp lót da mềm ôm chân. Đế cao su khâu chỉ quanh thân giày thay vì chỉ dán keo, bền hơn qua thời gian. Lót giày êm, tháo rời được để vệ sinh.",
    details: [
      "Thân giày da bò, lót da",
      "Đế cao su khâu chỉ, cao 3 cm",
      "Lót trong tháo rời",
      "Lau bằng khăn ẩm, tránh ngâm nước",
    ],
    material: "Da bò mặt trơn · Đế cao su",
    sizes: SHOE_SIZES,
    colors: [WHITE, BLACK],
    isNew: false,
    isBestSeller: true,
    releasedAt: "2026-08-25",
  },
  {
    id: "p09",
    slug: "giay-chelsea-boot-da-den",
    name: "Giày Chelsea Boot Da Đen",
    category: "giay",
    price: 1_890_000,
    image: giayChelsea.url,
    summary: "Chelsea boot mũi thon, da trơn bóng nhẹ.",
    description:
      "Chelsea boot cổ lửng với phom mũi thon thanh lịch. Hai bên là thun co giãn giúp xỏ chân nhanh, quai kéo phía sau chắc chắn. Đế ghép gót 2,5 cm, mặt đế cao su chống trượt cho những ngày mưa.",
    details: [
      "Thân giày da bò mặt trơn",
      "Thun co giãn hai bên, quai kéo sau gót",
      "Đế ghép, gót cao 2,5 cm",
      "Đánh xi định kỳ để giữ độ bóng",
    ],
    material: "Da bò mặt trơn · Lót da · Đế cao su",
    sizes: SHOE_SIZES,
    colors: [BLACK],
    isNew: true,
    isBestSeller: false,
    releasedAt: "2026-12-10",
  },
  {
    id: "p10",
    slug: "giay-penny-loafer-da-den",
    name: "Giày Penny Loafer Da Đen",
    category: "giay",
    price: 1_590_000,
    originalPrice: 1_790_000,
    image: giayLoafer.url,
    summary: "Loafer cổ điển, đế mỏng nhẹ, đi không cần tất.",
    description:
      "Penny loafer với đai ngang đặc trưng, dáng thấp và gọn. Da bò đánh bóng nhẹ, mềm dần theo bàn chân sau vài lần mang. Phù hợp với quần tây lẫn quần chino xắn gấu.",
    details: [
      "Thân giày da bò đánh bóng",
      "Đường khâu mũi kiểu moccasin",
      "Đế da ghép cao su ở gót",
      "Dùng cây giữ form khi cất giày",
    ],
    material: "Da bò · Lót da · Đế da ghép cao su",
    sizes: SHOE_SIZES,
    colors: [BLACK],
    isNew: false,
    isBestSeller: false,
    releasedAt: "2026-10-08",
  },
  {
    id: "p11",
    slug: "that-lung-da-bo-den",
    name: "Thắt Lưng Da Bò Khóa Kim",
    category: "phu-kien",
    price: 450_000,
    image: thatLung.url,
    summary: "Da bò nguyên tấm bản 3,5 cm, khóa kim loại xước mờ.",
    description:
      "Thắt lưng cắt từ một tấm da bò nguyên miếng, cạnh được sơn và mài tay. Bản rộng 3,5 cm vừa với đỉa quần tây lẫn quần jean. Khóa kim bằng hợp kim phủ xước mờ, không chói, không bong tróc.",
    details: [
      "Bản rộng 3,5 cm, dài 120 cm, cắt ngắn được",
      "Năm lỗ cài cách nhau 2,5 cm",
      "Khóa kim hợp kim phủ xước",
      "Tránh nước, bảo quản nơi khô thoáng",
    ],
    material: "Da bò nguyên tấm · Khóa hợp kim",
    sizes: ["Free size"],
    colors: [BLACK],
    isNew: false,
    isBestSeller: true,
    releasedAt: "2026-05-30",
  },
  {
    id: "p12",
    slug: "tui-deo-cheo-da-den",
    name: "Túi Đeo Chéo Da Hạt",
    category: "phu-kien",
    price: 890_000,
    image: tuiDeoCheo.url,
    summary: "Túi nhỏ gọn đựng vừa điện thoại, ví và chìa khóa.",
    description:
      "Túi đeo chéo dáng hộp bằng da hạt chống xước, kích thước vừa đủ cho những thứ cần mang mỗi ngày. Ngăn chính có khóa kéo hai chiều, ngăn phụ phía trước để lấy đồ nhanh. Dây đeo bản dệt điều chỉnh được độ dài.",
    details: [
      "Kích thước 18 × 22 × 6 cm",
      "Một ngăn chính, một ngăn trước, một ngăn thẻ bên trong",
      "Dây đeo điều chỉnh 70–130 cm",
      "Lau bằng khăn khô mềm",
    ],
    material: "Da bò dập hạt · Lót vải canvas",
    sizes: ["Free size"],
    colors: [BLACK],
    isNew: true,
    isBestSeller: false,
    releasedAt: "2026-12-01",
  },
  {
    id: "p13",
    slug: "mu-luoi-trai-cotton-den",
    name: "Mũ Lưỡi Trai Cotton Trơn",
    category: "phu-kien",
    price: 250_000,
    image: muLuoiTrai.url,
    summary: "Mũ sáu múi trơn, không logo, khóa điều chỉnh phía sau.",
    description:
      "Mũ lưỡi trai sáu múi bằng cotton twill đã giặt mềm, đội lên là vừa, không cần thời gian làm quen. Lưỡi cong nhẹ, sáu lỗ thoáng khí thêu chỉ cùng màu, khóa kim loại phía sau điều chỉnh theo vòng đầu.",
    details: [
      "Vòng đầu điều chỉnh 55–60 cm",
      "Sáu lỗ thoáng khí thêu chỉ",
      "Băng thấm mồ hôi bằng cotton",
      "Giặt tay, giữ form lưỡi khi phơi",
    ],
    material: "100% cotton twill",
    sizes: ["Free size"],
    colors: [BLACK, GREY, CREAM],
    isNew: false,
    isBestSeller: false,
    releasedAt: "2026-07-21",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export const bestSellers = products.filter((product) => product.isBestSeller);

export const newArrivals = [...products]
  .filter((product) => product.isNew)
  .toSorted((a, b) => b.releasedAt.localeCompare(a.releasedAt));

/** Mọi kích thước có trong cửa hàng, theo thứ tự hiển thị ở bộ lọc. */
export const allSizes = [...CLOTHING_SIZES, ...SHOE_SIZES, "Free size"];
