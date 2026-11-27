// Nhóm 2: 3 bộ Case Study hoàn chỉnh + 27 câu hỏi ngữ cảnh code (chuẩn CT176)
window.OOP_CONTEXTS = {
  ctx_giangvien: {
    id: "ctx_giangvien",
    title: "Case Study 1: Quản lý Nhân sự & Giảng viên",
    subtitle: "Package nhansu & app • Kế thừa, Đa hình, Kết tập (has-a), Phạm vi truy cập, Static",
    code: `// ==================== File: nhansu/NhanVien.java ====================
package nhansu;

public class NhanVien {
    private String maNV;
    protected String hoTen;
    double heSoLuong;              // phạm vi default (package-private)
    public static int demNV = 0;

    public NhanVien() {
        this.maNV = "NV00";
        this.hoTen = "Chua ro";
        this.heSoLuong = 2.34;
        demNV++;
    }

    public NhanVien(String maNV, String hoTen, double heSoLuong) {
        this.maNV = maNV;
        this.hoTen = hoTen;
        this.heSoLuong = heSoLuong;
        demNV++;
    }

    public NhanVien(NhanVien nv) {
        this.maNV = nv.maNV;
        this.hoTen = nv.hoTen;
        this.heSoLuong = nv.heSoLuong;
        demNV++;
    }

    public String getMaNV() { return maNV; }
    public static int getDemNV() { return demNV; }

    public double tinhLuong() {
        return heSoLuong * 1800000;
    }

    public void hienThi() {
        System.out.println(maNV + " - " + hoTen + " - Luong: " + tinhLuong());
    }
}

// ==================== File: nhansu/GiangVien.java ====================
package nhansu;

public class GiangVien extends NhanVien {
    private int soGioDay;

    public GiangVien(String maNV, String hoTen, double hsl, int soGioDay) {
        super(maNV, hoTen, hsl);
        this.soGioDay = soGioDay;
    }

    @Override
    public double tinhLuong() {
        return super.tinhLuong() + soGioDay * 150000;
    }

    public void chamBai() {
        System.out.println(hoTen + " dang cham bai.");
    }
}

// ==================== File: nhansu/Khoa.java ====================
package nhansu;

public class Khoa {
    private String tenKhoa;
    private NhanVien[] dsNV;
    private int soLuong;

    public Khoa(String tenKhoa, int max) {
        this.tenKhoa = tenKhoa;
        this.dsNV = new NhanVien[max];
        this.soLuong = 0;
    }

    public void themNV(NhanVien nv) {
        if (soLuong < dsNV.length) {
            dsNV[soLuong++] = nv;
        }
    }
}

// ==================== File: app/Main.java ====================
package app;
import nhansu.*;

public class Main {
    public static void main(String[] args) {
        // Các câu hỏi sẽ kiểm tra đoạn lệnh viết tại đây
    }
}`
  },

  ctx_phuongtien: {
    id: "ctx_phuongtien",
    title: "Case Study 2: Quản lý Phương tiện Giao thông",
    subtitle: "Package giaothong & kiemtra • Lớp trừu tượng, Đa hình, Mảng đối tượng, Copy",
    code: `// ==================== File: giaothong/PhuongTien.java ====================
package giaothong;

public abstract class PhuongTien {
    private String bienSo;
    protected int namSX;
    String hangSX;                 // phạm vi default
    public static int tongXe = 0;

    // Lưu ý: KHÔNG có constructor không tham số!
    public PhuongTien(String bienSo, int namSX, String hangSX) {
        this.bienSo = bienSo;
        this.namSX = namSX;
        this.hangSX = hangSX;
        tongXe++;
    }

    public PhuongTien(PhuongTien pt) {
        this.bienSo = pt.bienSo;
        this.namSX = pt.namSX;
        this.hangSX = pt.hangSX;
        tongXe++;
    }

    public String getBienSo() { return bienSo; }
    public abstract double tinhPhiGuiXe(int soGio);

    public void inThongTin() {
        System.out.println(bienSo + " (" + hangSX + ", " + namSX + ")");
    }
}

// ==================== File: giaothong/XeMay.java ====================
package giaothong;

public class XeMay extends PhuongTien {
    private int dungTich;

    public XeMay(String bienSo, int namSX, String hangSX, int dungTich) {
        super(bienSo, namSX, hangSX);
        this.dungTich = dungTich;
    }

    @Override
    public double tinhPhiGuiXe(int soGio) {
        return soGio * 3000;
    }
}

// ==================== File: giaothong/Oto.java ====================
package giaothong;

public class Oto extends PhuongTien {
    private int soCho;

    public Oto(String bienSo, int namSX, String hangSX, int soCho) {
        super(bienSo, namSX, hangSX);
        this.soCho = soCho;
    }

    public Oto(Oto o) {
        super(o);
        this.soCho = o.soCho;
    }

    @Override
    public double tinhPhiGuiXe(int soGio) {
        return soGio * 15000 + (soCho > 4 ? 5000 : 0);
    }

    public void batDieuHoa() {
        System.out.println("Oto " + getBienSo() + " bat dieu hoa.");
    }
}

// ==================== File: giaothong/BaiDoXe.java ====================
package giaothong;

public class BaiDoXe {
    private PhuongTien[] dsXe;
    private int n;

    public BaiDoXe(int sucChua) {
        this.dsXe = new PhuongTien[sucChua];
        this.n = 0;
    }

    public void tiepNhan(PhuongTien pt) {
        if (n < dsXe.length) dsXe[n++] = pt;
    }
}

// ==================== File: kiemtra/XeTai.java ====================
package kiemtra;
import giaothong.PhuongTien;

public class XeTai extends PhuongTien {
    private double taiTrong;
    public XeTai(String bs, int nam, String hang, double tt) {
        super(bs, nam, hang);
        this.taiTrong = tt;
    }
    @Override
    public double tinhPhiGuiXe(int soGio) { return soGio * 25000; }
}`
  },

  ctx_nganhang: {
    id: "ctx_nganhang",
    title: "Case Study 3: Quản lý Tài khoản Ngân hàng",
    subtitle: "Package nganhang & test • Static, Void, Downcasting, Copy Constructor, Mảng",
    code: `// ==================== File: nganhang/TaiKhoan.java ====================
package nganhang;

public class TaiKhoan {
    private String soTK;
    protected double soDu;
    String chuTK;                         // phạm vi default
    public static double laiSuatCoBan = 0.05;
    public static int soLuongTK = 0;

    public TaiKhoan(String soTK, String chuTK, double soDu) {
        this.soTK = soTK;
        this.chuTK = chuTK;
        this.soDu = soDu;
        soLuongTK++;
    }

    public TaiKhoan(TaiKhoan tk) {
        this.soTK = tk.soTK;
        this.chuTK = tk.chuTK;
        this.soDu = tk.soDu;
        soLuongTK++;
    }

    public String getSoTK() { return soTK; }
    public double getSoDu() { return soDu; }

    public void napTien(double soTien) {
        if (soTien > 0) this.soDu += soTien;
    }

    public boolean rutTien(double soTien) {
        if (soTien > 0 && soTien <= soDu) {
            soDu -= soTien;
            return true;
        }
        return false;
    }

    public static void doiLaiSuat(double moi) {
        laiSuatCoBan = moi;
    }
}

// ==================== File: nganhang/TaiKhoanTietKiem.java ====================
package nganhang;

public class TaiKhoanTietKiem extends TaiKhoan {
    private int kyHan; // tính theo tháng

    public TaiKhoanTietKiem(String soTK, String chuTK, double soDu, int kyHan) {
        super(soTK, chuTK, soDu);
        this.kyHan = kyHan;
    }

    @Override
    public boolean rutTien(double soTien) {
        // Phạt 10% nếu rút tiền từ tài khoản tiết kiệm
        double tongTru = soTien * 1.1;
        if (soTien > 0 && tongTru <= soDu) {
            soDu -= tongTru;
            return true;
        }
        return false;
    }

    public int getKyHan() { return kyHan; }
}

// ==================== File: nganhang/KhachHang.java ====================
package nganhang;

public class KhachHang {
    private String tenKH;
    private TaiKhoan[] dsTK;
    private int soTKHienTai;

    public KhachHang(String tenKH, int toiDa) {
        this.tenKH = tenKH;
        this.dsTK = new TaiKhoan[toiDa];
        this.soTKHienTai = 0;
    }

    public void moTaiKhoan(TaiKhoan tk) {
        dsTK[soTKHienTai++] = tk; // Lưu ý: chưa kiểm tra tràn mảng!
    }
}

// ==================== File: test/AppNganHang.java ====================
package test;
import nganhang.*;

public class AppNganHang {
    public static void main(String[] args) {
        // Các câu hỏi kiểm tra tại đây
    }
}`
  }
};

window.OOP_CASESTUDY_QUESTIONS = [
  // ==================== CASE STUDY 1: NHÂN SỰ & GIẢNG VIÊN (q16 - q24) ====================
  {
    id: "q16",
    topic: "Phạm vi truy cập",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Bên trong hàm `main` của lớp `app.Main` (khác package `nhansu`), câu lệnh nào sau đây BIÊN DỊCH THÀNH CÔNG?",
    codeSnippet: `NhanVien nv = new NhanVien("NV01", "An", 3.0);`,
    options: [
      "System.out.println(nv.maNV);",
      "System.out.println(nv.hoTen);",
      "System.out.println(nv.heSoLuong);",
      "System.out.println(nv.getMaNV());"
    ],
    correctIndex: 3,
    explanation:
      "Đáp án D đúng vì `getMaNV()` có phạm vi `public` nên gọi được từ bất kỳ package nào.\n• A sai vì `maNV` là `private`, chỉ truy cập được bên trong lớp `NhanVien`.\n• B sai vì `hoTen` là `protected`, còn `app.Main` vừa khác package vừa KHÔNG kế thừa `NhanVien`.\n• C sai vì `heSoLuong` có phạm vi `default`, chỉ truy cập được trong cùng package `nhansu`."
  },
  {
    id: "q17",
    topic: "Constructor & Copy",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Nếu muốn bổ sung Constructor sao chép (Copy Constructor) cho lớp `GiangVien`, cài đặt nào sau đây là ĐÚNG?",
    codeSnippet: null,
    options: [
      "public GiangVien(GiangVien gv) { this = gv; }",
      "public GiangVien(GiangVien gv) { this.soGioDay = gv.soGioDay; super(gv); }",
      "public GiangVien(GiangVien gv) { super(gv); this.soGioDay = gv.soGioDay; }",
      "public GiangVien(GiangVien gv) { this.maNV = gv.maNV; this.hoTen = gv.hoTen; this.soGioDay = gv.soGioDay; }"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Gọi `super(gv)` ở dòng đầu tiên để tận dụng Copy Constructor của lớp cha `NhanVien` (vì `GiangVien` là lớp con của `NhanVien` nên truyền `gv` vào tham số `NhanVien` là upcasting hợp lệ), sau đó sao chép `soGioDay`.\n• A sai hoàn toàn: trong Java không thể gán cho `this` (`this = gv` gây lỗi biên dịch).\n• B sai vì `super(gv)` phải đặt ở DÒNG ĐẦU TIÊN của constructor.\n• D sai vì `maNV` là `private` ở lớp cha `NhanVien`, lớp con `GiangVien` không truy cập trực tiếp `this.maNV` hay `gv.maNV` được."
  },
  {
    id: "q18",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Trong hàm `main` của `app.Main`, điều gì xảy ra khi biên dịch đoạn mã sau?",
    codeSnippet: `GiangVien gv = new GiangVien("GV01", "Binh", 3.0, 10);\nSystem.out.println("Thong tin: " + gv.hienThi());`,
    options: [
      "In ra `Thong tin: GV01 - Binh - Luong: 6900000.0`",
      "In ra `Thong tin: null`",
      "Lỗi biên dịch vì `hienThi()` trả về kiểu `void`, không thể dùng trong biểu thức nối chuỗi hoặc `System.out.println(...)`",
      "Lỗi lúc chạy (Runtime Exception)"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Phương thức `hienThi()` có kiểu trả về là `void` (không trả về giá trị nào), nên KHÔNG thể đặt bên trong `System.out.println(...)` hoặc nối chuỗi bằng toán tử `+`. Phải gọi riêng: `gv.hienThi();`.\n• A, B, D đều sai vì trình biên dịch Java chặn lỗi này ngay ở bước biên dịch (`'void' type not allowed here`)."
  },
  {
    id: "q19",
    topic: "Mảng & Static",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Giả sử ban đầu `NhanVien.demNV == 0`. Sau khi thực thi đoạn lệnh sau trong `app.Main`, giá trị in ra là bao nhiêu?",
    codeSnippet: `NhanVien nv1 = new NhanVien("NV01", "An", 2.5);\nGiangVien gv1 = new GiangVien("GV01", "Binh", 3.0, 20);\nNhanVien nv2 = nv1;\nNhanVien nv3 = new NhanVien(nv1);\nSystem.out.println(NhanVien.getDemNV());`,
    options: [
      "2",
      "3",
      "4",
      "1"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng (kết quả là 3):\n1. `new NhanVien(...)` gọi constructor 3 tham số -> `demNV` tăng lên 1.\n2. `new GiangVien(...)` gọi `super(...)` -> chạy constructor của `NhanVien` -> `demNV` tăng lên 2.\n3. `NhanVien nv2 = nv1;` chỉ gán tham chiếu, KHÔNG gọi `new`/constructor -> `demNV` vẫn là 2.\n4. `new NhanVien(nv1)` gọi copy constructor -> `demNV` tăng lên 3.\n• A sai (quên tính `GiangVien` gọi `super()` hoặc quên tính copy constructor).\n• C sai (nhầm `nv2 = nv1` cũng tạo đối tượng mới)."
  },
  {
    id: "q20",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Trong `app.Main`, câu lệnh nào sau đây gây LỖI BIÊN DỊCH?",
    codeSnippet: null,
    options: [
      "int s1 = NhanVien.getDemNV();",
      "int s2 = NhanVien.demNV;",
      "double luong = NhanVien.tinhLuong();",
      "NhanVien nv = new NhanVien(); double luong = nv.tinhLuong();"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C gây lỗi biên dịch: `tinhLuong()` là phương thức non-static (instance method), bắt buộc phải gọi thông qua một đối tượng cụ thể, KHÔNG thể gọi qua tên lớp `NhanVien.tinhLuong()`.\n• A và B hợp lệ vì `getDemNV()` và `demNV` đều là `public static`.\n• D hợp lệ vì gọi `tinhLuong()` trên đối tượng `nv`."
  },
  {
    id: "q21",
    topic: "Kế thừa & Đa hình",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Kết quả in ra của đoạn mã sau trong `app.Main` là gì?",
    codeSnippet: `NhanVien nv = new GiangVien("GV02", "Chi", 2.0, 10);\nSystem.out.println(nv.tinhLuong());`,
    options: [
      "3600000.0 (gọi `tinhLuong()` của `NhanVien` vì kiểu khai báo là `NhanVien`)",
      "5100000.0 (gọi `tinhLuong()` của `GiangVien` nhờ cơ chế đa hình động)",
      "1500000.0 (chỉ tính tiền giờ dạy)",
      "Lỗi biên dịch vì không thể gán `new GiangVien(...)` cho biến kiểu `NhanVien`"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Nhờ cơ chế Upcasting và Đa hình lúc chạy (Runtime Polymorphism / Dynamic Binding), dù biến `nv` khai báo kiểu `NhanVien`, đối tượng thực tế là `GiangVien` nên `nv.tinhLuong()` gọi bản ghi đè của `GiangVien`: `2.0 * 1800000 + 10 * 150000 = 3600000 + 1500000 = 5100000.0`.\n• A sai vì Java liên kết động phương thức instance bị ghi đè.\n• C sai vì `GiangVien.tinhLuong()` có cộng `super.tinhLuong()`.\n• D sai vì Upcasting từ lớp con lên lớp cha luôn hợp lệ."
  },
  {
    id: "q22",
    topic: "Kế thừa & Đa hình",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Điều gì xảy ra khi biên dịch và chạy đoạn mã sau trong `app.Main`?",
    codeSnippet: `NhanVien nv = new NhanVien("NV05", "Dung", 2.5);\nGiangVien gv = (GiangVien) nv;\ngv.chamBai();`,
    options: [
      "Lỗi biên dịch ở dòng ép kiểu `(GiangVien) nv`.",
      "Chạy thành công và in ra `Dung dang cham bai.`.",
      "Biên dịch thành công nhưng khi chạy ném ngoại lệ `ClassCastException`.",
      "Biên dịch thành công nhưng khi chạy ném ngoại lệ `NullPointerException`."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Trình biên dịch cho phép ép kiểu tường minh từ lớp cha xuống lớp con (Downcasting) vì `GiangVien` kế thừa `NhanVien`. Tuy nhiên, lúc chạy (runtime), JVM kiểm tra thấy đối tượng thực tế mà `nv` trỏ tới chỉ là `NhanVien` (không phải `GiangVien`), nên ném ra `ClassCastException`.\n• A sai vì lỗi chỉ xảy ra lúc chạy.\n• B sai vì không thể biến một `NhanVien` thuần thành `GiangVien`.\n• D sai vì `nv` không bị `null`."
  },
  {
    id: "q23",
    topic: "Mảng & Static",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Giả sử trong lớp `Khoa`, ta khởi tạo `Khoa k = new Khoa(\"CNTT\", 5);` và chỉ gọi `k.themNV(new NhanVien());` ĐÚNG 1 LẦN. Nếu thêm hàm `inTatCa()` bên dưới vào `Khoa` rồi gọi `k.inTatCa()`, điều gì sẽ xảy ra?",
    codeSnippet: `public void inTatCa() {\n    for (int i = 0; i < dsNV.length; i++) {\n        dsNV[i].hienThi();\n    }\n}`,
    options: [
      "In ra thông tin 1 nhân viên rồi kết thúc bình thường.",
      "In ra thông tin 1 nhân viên, sau đó ở `i = 1` ném ngoại lệ `NullPointerException`.",
      "Ném ngoại lệ `ArrayIndexOutOfBoundsException`.",
      "In ra 5 dòng thông tin nhân viên mặc định."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: `new NhanVien[5]` chỉ tạo mảng chứa 5 ô tham chiếu có giá trị mặc định `null` (KHÔNG tự `new` 5 đối tượng). Sau khi thêm 1 nhân viên vào `dsNV[0]`, các ô `dsNV[1]..dsNV[4]` vẫn là `null`. Vòng lặp duyệt đến `dsNV.length` (5) thay vì `soLuong` (1) nên khi gọi `dsNV[1].hienThi()` sẽ gặp `NullPointerException`.\n• A và D sai vì các phần tử chưa gán đều là `null`.\n• C sai vì `i < dsNV.length` không vượt quá chỉ số mảng."
  },
  {
    id: "q24",
    topic: "Constructor & Copy",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_giangvien",
    question: "Nếu viết Copy Constructor cho lớp `Khoa` như đoạn code dưới đây, lỗi thiết kế nghiêm trọng nhất là gì?",
    codeSnippet: `public Khoa(Khoa k) {\n    this.tenKhoa = k.tenKhoa;\n    this.soLuong = k.soLuong;\n    this.dsNV = k.dsNV;\n}`,
    options: [
      "Lỗi biên dịch vì không thể truy cập `k.dsNV` (private).",
      "Đây là sao chép cạn (Shallow Copy): hai đối tượng `Khoa` dùng chung cùng một mảng `dsNV`, nên thêm/sửa nhân viên ở khoa này sẽ làm thay đổi khoa kia.",
      "Lỗi biên dịch vì thiếu `super(k)`.",
      "Không có lỗi nào, đây là Deep Copy hoàn chỉnh."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: `this.dsNV = k.dsNV;` chỉ sao chép tham chiếu đến mảng cũ. Muốn Deep Copy, phải cấp phát mảng mới `this.dsNV = new NhanVien[k.dsNV.length];` và sao chép từng phần tử (tạo đối tượng mới cho từng nhân viên/giảng viên).\n• A sai vì bên trong lớp `Khoa`, ta hoàn toàn truy cập được thuộc tính `private` của một đối tượng `Khoa` khác (`k.dsNV`).\n• C sai vì lớp cha của `Khoa` là `Object` có sẵn constructor không tham số."
  },

  // ==================== CASE STUDY 2: PHƯƠNG TIỆN GIAO THÔNG (q25 - q33) ====================
  {
    id: "q25",
    topic: "Kế thừa & Đa hình",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Xét lớp trừu tượng `PhuongTien`, dòng lệnh nào sau đây HỢP LỆ trong Java?",
    codeSnippet: null,
    options: [
      "PhuongTien pt = new PhuongTien(\"65A-123\", 2022, \"Honda\");",
      "PhuongTien[] ds = new PhuongTien[10];",
      "PhuongTien pt = new PhuongTien();",
      "Cả A và B đều hợp lệ."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Không thể tạo ĐỐI TƯỢNG trực tiếp từ `abstract class` (`new PhuongTien(...)`), nhưng HOÀN TOÀN có thể tạo MẢNG chứa các biến tham chiếu kiểu `PhuongTien` (`new PhuongTien[10]`) để lưu trữ các đối tượng lớp con như `XeMay`, `Oto`, `XeTai`.\n• A và C sai vì không thể khởi tạo trực tiếp lớp trừu tượng bằng `new PhuongTien(...)` (C còn sai thêm vì không có constructor rỗng)."
  },
  {
    id: "q26",
    topic: "Phạm vi truy cập",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Bên trong một phương thức của lớp `kiemtra.XeTai` (kế thừa `giaothong.PhuongTien`, khác package), câu lệnh nào sau đây HỢP LỆ?",
    codeSnippet: `// Bên trong lớp kiemtra.XeTai`,
    options: [
      "System.out.println(this.bienSo);",
      "System.out.println(this.hangSX);",
      "System.out.println(this.namSX);",
      "PhuongTien p = new XeMay(\"65B1\", 2023, \"Yamaha\", 150); System.out.println(p.namSX);"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: `namSX` có phạm vi `protected`, nên lớp con `XeTai` dù ở khác package vẫn truy cập được thông qua chính nó (`this.namSX`).\n• A sai vì `bienSo` là `private` trong `PhuongTien`.\n• B sai vì `hangSX` là `default` (chỉ truy cập trong cùng package `giaothong`).\n• D sai (bẫy kinh điển của `protected`!): ở khác package, lớp con `XeTai` chỉ truy cập được `protected` qua tham chiếu kiểu `XeTai` (hoặc `this`), KHÔNG truy cập được qua tham chiếu kiểu lớp cha `PhuongTien p`!"
  },
  {
    id: "q27",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Nếu viết vòng lặp duyệt mảng `dsXe` (kích thước 5, đã đầy 5 xe) như sau thì kết quả là gì?",
    codeSnippet: `for (int i = 0; i <= dsXe.length; i++) {\n    dsXe[i].inThongTin();\n}`,
    options: [
      "In đủ thông tin của 5 xe và kết thúc bình thường.",
      "In thông tin 5 xe rồi ném ngoại lệ `ArrayIndexOutOfBoundsException` khi `i == 5`.",
      "Lỗi biên dịch vì điều kiện `<=` không hợp lệ với mảng.",
      "Ném ngoại lệ `NullPointerException`."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Mảng có `length = 5` thì chỉ số hợp lệ là từ `0` đến `4` (`dsXe.length - 1`). Do dùng điều kiện `i <= dsXe.length`, khi `i = 5` chương trình truy cập `dsXe[5]` gây ra `ArrayIndexOutOfBoundsException`.\n• A sai vì vượt chỉ số.\n• C sai vì Java không kiểm tra vượt biên mảng lúc biên dịch.\n• D sai vì lỗi xảy ra ở bước truy cập chỉ số `dsXe[5]` trước khi gọi hàm."
  },
  {
    id: "q28",
    topic: "Kế thừa & Đa hình",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Điều gì xảy ra với đoạn mã sau?",
    codeSnippet: `PhuongTien pt = new Oto("65A-999", 2024, "Toyota", 7);\npt.batDieuHoa();`,
    options: [
      "Chạy thành công và in ra `Oto 65A-999 bat dieu hoa.`.",
      "Lỗi biên dịch vì lớp `PhuongTien` không định nghĩa phương thức `batDieuHoa()`.",
      "Biên dịch thành công nhưng ném `ClassCastException` lúc chạy.",
      "Không in ra gì cả."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Lúc biên dịch, trình biên dịch chỉ kiểm tra phương thức có tồn tại trên KIỂU KHAI BÁO (`PhuongTien`) hay không. Vì `batDieuHoa()` là phương thức riêng của `Oto`, muốn gọi phải ép kiểu xuống: `((Oto) pt).batDieuHoa();`.\n• A, C, D đều sai vì code không qua được bước biên dịch."
  },
  {
    id: "q29",
    topic: "Constructor & Copy",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Nếu ta thêm một constructor không tham số vào lớp `XeMay` như sau, điều gì sẽ xảy ra?",
    codeSnippet: `public XeMay() {\n    this.dungTich = 110;\n}`,
    options: [
      "Biên dịch thành công, các thuộc tính kế thừa nhận giá trị mặc định.",
      "Lỗi biên dịch vì Java tự chèn `super();` nhưng lớp cha `PhuongTien` không có constructor không tham số.",
      "Lỗi lúc chạy (Runtime Exception).",
      "Biên dịch thành công vì `XeMay` là lớp con của `abstract class`."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Khi constructor của lớp con không gọi tường minh `super(...)`, trình biên dịch tự động chèn `super();` ở dòng đầu tiên. Tuy nhiên `PhuongTien` đã khai báo constructor có tham số nên không có constructor mặc định `PhuongTien()` -> lỗi biên dịch!\n• A, C, D sai vì quy tắc này áp dụng cho mọi lớp kế thừa, kể cả kế thừa từ `abstract class`."
  },
  {
    id: "q30",
    topic: "Mảng & Static",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Giả sử `PhuongTien.tongXe == 0`. Sau khi chạy đoạn mã sau, giá trị `PhuongTien.tongXe` là bao nhiêu?",
    codeSnippet: `PhuongTien[] ds = new PhuongTien[4];\nds[0] = new XeMay("65B1", 2021, "Honda", 125);\nOto o1 = new Oto("65A1", 2023, "Mazda", 5);\nds[1] = o1;\nds[2] = new Oto(o1);\nSystem.out.println(PhuongTien.tongXe);`,
    options: [
      "4",
      "3",
      "2",
      "5"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng (kết quả là 3):\n• `new PhuongTien[4]` chỉ tạo mảng 4 tham chiếu `null`, không gọi constructor của `PhuongTien` (`tongXe = 0`).\n• `new XeMay(...)` gọi `super(...)` -> `tongXe = 1`.\n• `new Oto(...)` gọi `super(...)` -> `tongXe = 2`.\n• `ds[1] = o1;` chỉ gán tham chiếu -> `tongXe` vẫn là 2.\n• `new Oto(o1)` gọi `super(o1)` (copy constructor của `PhuongTien`) -> `tongXe = 3`.\n• A, C, D đều đếm sai số lần gọi constructor."
  },
  {
    id: "q31",
    topic: "Kế thừa & Đa hình",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Để duyệt mảng `dsXe` (có `n` phần tử gồm cả `XeMay` và `Oto`) và CHỈ gọi `batDieuHoa()` cho các đối tượng là `Oto` mà không bị `ClassCastException`, đoạn code nào đúng?",
    codeSnippet: null,
    options: [
      "for (int i = 0; i < n; i++) { ((Oto) dsXe[i]).batDieuHoa(); }",
      "for (int i = 0; i < n; i++) { if (dsXe[i] instanceof Oto) { ((Oto) dsXe[i]).batDieuHoa(); } }",
      "for (int i = 0; i < n; i++) { if (dsXe[i] == Oto) { dsXe[i].batDieuHoa(); } }",
      "for (int i = 0; i < n; i++) { if (dsXe[i] instanceof PhuongTien) { ((Oto) dsXe[i]).batDieuHoa(); } }"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Kiểm tra `dsXe[i] instanceof Oto` trước khi ép kiểu `(Oto) dsXe[i]` đảm bảo an toàn kiểu lúc chạy.\n• A sai vì gặp `XeMay` sẽ văng `ClassCastException`.\n• C sai cú pháp Java (không dùng `==` với tên lớp, và vẫn chưa ép kiểu).\n• D sai vì cả `XeMay` cũng là `instanceof PhuongTien`, nên vẫn sẽ ép nhầm `XeMay` sang `Oto`."
  },
  {
    id: "q32",
    topic: "Kế thừa & Đa hình",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Nếu lớp con `XeDap extends PhuongTien` cài đặt phương thức `tinhPhiGuiXe` như bên dưới, lỗi nào sẽ xảy ra?",
    codeSnippet: `public class XeDap extends PhuongTien {\n    public XeDap(String bs, int nam, String hang) { super(bs, nam, hang); }\n    @Override\n    protected double tinhPhiGuiXe(int soGio) {\n        return soGio * 1000;\n    }\n}`,
    options: [
      "Không có lỗi, biên dịch và chạy bình thường.",
      "Lỗi biên dịch vì giảm phạm vi truy cập từ `public` xuống `protected` khi ghi đè.",
      "Lỗi biên dịch vì không được dùng `@Override` cho phương thức `abstract`.",
      "Lỗi lúc chạy khi gọi `tinhPhiGuiXe`."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Ở lớp cha `PhuongTien`, `tinhPhiGuiXe(int)` có phạm vi `public`. Khi ghi đè ở lớp con, phạm vi truy cập KHÔNG được hẹp hơn (`protected` hẹp hơn `public`) -> lỗi biên dịch `attempting to assign weaker access privileges`.\n• A và D sai vì không biên dịch được.\n• C sai vì `@Override` dùng được và rất được khuyến khích khi cài đặt phương thức `abstract`."
  },
  {
    id: "q33",
    topic: "Constructor & Copy",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_phuongtien",
    question: "Khi cài đặt Deep Copy cho lớp `BaiDoXe` (chứa mảng đa hình `PhuongTien[] dsXe`), tại sao KHÔNG thể viết `this.dsXe[i] = new PhuongTien(b.dsXe[i]);`?",
    codeSnippet: `public BaiDoXe(BaiDoXe b) {\n    this.dsXe = new PhuongTien[b.dsXe.length];\n    this.n = b.n;\n    for (int i = 0; i < b.n; i++) {\n        this.dsXe[i] = new PhuongTien(b.dsXe[i]); // Dòng gây lỗi!\n    }\n}`,
    options: [
      "Vì `PhuongTien` không có copy constructor.",
      "Vì `PhuongTien` là `abstract class` nên không thể dùng `new PhuongTien(...)`; cần kiểm tra loại thực tế (`instanceof` hoặc phương thức `clone()`/copy đa hình) để khởi tạo đúng lớp con (`new Oto(...)`, `new XeMay(...)`).",
      "Vì mảng `this.dsXe` chưa được khởi tạo.",
      "Vì không thể truy cập `b.dsXe[i]` trong vòng lặp."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: `PhuongTien` là lớp trừu tượng nên không thể dùng `new PhuongTien(...)` để tạo thể hiện. Ngoài ra, để giữ nguyên bản chất đa hình của từng xe, ta cần tạo bản sao đúng lớp con (ví dụ kiểm tra `instanceof Oto` -> `new Oto((Oto) b.dsXe[i])`, hoặc khai báo phương thức trừu tượng `public abstract PhuongTien copy();`).\n• A sai vì `PhuongTien` CÓ định nghĩa copy constructor (dùng cho lớp con gọi `super(pt)`).\n• C, D đều sai vì mảng đã `new` ở dòng 2 và cùng lớp `BaiDoXe` truy cập được `b.dsXe`."
  },

  // ==================== CASE STUDY 3: TÀI KHOẢN NGÂN HÀNG (q34 - q42) ====================
  {
    id: "q34",
    topic: "Phạm vi truy cập",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Bên trong một phương thức của lớp `KhachHang` (cùng `package nganhang` với `TaiKhoan`), giả sử có biến `TaiKhoan tk = dsTK[0];`. Truy cập nào sau đây bị LỖI BIÊN DỊCH?",
    codeSnippet: `// Bên trong lớp nganhang.KhachHang`,
    options: [
      "tk.soDu",
      "tk.chuTK",
      "tk.soTK",
      "TaiKhoan.laiSuatCoBan"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C bị lỗi biên dịch vì `soTK` là `private` trong lớp `TaiKhoan` — dù `KhachHang` ở cùng package `nganhang`, nó vẫn KHÔNG thể truy cập thuộc tính `private` của lớp khác (phải gọi `tk.getSoTK()`).\n• A hợp lệ vì `protected` cho phép truy cập trong cùng package.\n• B hợp lệ vì `default` cho phép truy cập trong cùng package.\n• D hợp lệ vì `laiSuatCoBan` là `public static`."
  },
  {
    id: "q35",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Trong `AppNganHang.main`, câu lệnh nào sau đây gây LỖI BIÊN DỊCH?",
    codeSnippet: `TaiKhoan tk = new TaiKhoan("001", "Hoa", 1000);`,
    options: [
      "tk.napTien(500);",
      "boolean ok = tk.rutTien(200);",
      "System.out.println(tk.rutTien(200));",
      "System.out.println(tk.napTien(500));"
    ],
    correctIndex: 3,
    explanation:
      "Đáp án D gây lỗi biên dịch: `napTien(double)` có kiểu trả về là `void` nên KHÔNG thể truyền làm đối số cho `System.out.println(...)`.\n• A hợp lệ vì gọi phương thức `void` như một câu lệnh độc lập.\n• B và C hợp lệ vì `rutTien(double)` trả về `boolean`."
  },
  {
    id: "q36",
    topic: "Mảng & Static",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Trong lớp `TaiKhoan`, nếu sửa phương thức `static doiLaiSuat` thành đoạn code sau thì điều gì xảy ra?",
    codeSnippet: `public static void doiLaiSuat(double moi) {\n    laiSuatCoBan = moi;\n    soDu = soDu * (1 + moi);\n}`,
    options: [
      "Cập nhật `laiSuatCoBan` và tăng `soDu` cho tất cả các tài khoản đang có.",
      "Lỗi biên dịch vì phương thức `static` không thể truy cập trực tiếp thuộc tính non-static `soDu`.",
      "Chỉ cập nhật `soDu` của tài khoản đầu tiên.",
      "Lỗi lúc chạy (NullPointerException)."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: `doiLaiSuat` là phương thức `static`, không gắn với bất kỳ đối tượng `TaiKhoan` cụ thể nào, nên trình biên dịch không biết `soDu` là của tài khoản nào -> báo lỗi biên dịch `non-static variable soDu cannot be referenced from a static context`.\n• A, C, D đều sai vì code không thể biên dịch."
  },
  {
    id: "q37",
    topic: "Constructor & Copy",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Xét các cách viết Copy Constructor cho lớp `TaiKhoanTietKiem`, cách nào KHÔNG gây lỗi biên dịch?",
    codeSnippet: null,
    options: [
      "public TaiKhoanTietKiem(TaiKhoanTietKiem t) { this.kyHan = t.kyHan; super(t); }",
      "public TaiKhoanTietKiem(TaiKhoanTietKiem t) { this = new TaiKhoanTietKiem(t.getSoTK(), t.chuTK, t.soDu, t.kyHan); }",
      "public TaiKhoanTietKiem(TaiKhoanTietKiem t) { super(t); this.kyHan = t.kyHan; }",
      "public TaiKhoanTietKiem(TaiKhoanTietKiem t) { this.kyHan = t.kyHan; }"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: `super(t)` đứng đầu tiên và gọi Copy Constructor `TaiKhoan(TaiKhoan)` của lớp cha, tiếp theo sao chép `this.kyHan = t.kyHan`.\n• A sai vì `super(t)` không ở dòng đầu tiên.\n• B sai vì không được gán cho `this`.\n• D sai vì trình biên dịch tự chèn `super();` nhưng `TaiKhoan` không có constructor không tham số."
  },
  {
    id: "q38",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Kết quả in ra của đoạn mã sau trong `AppNganHang.main` là gì?",
    codeSnippet: `TaiKhoan tk1 = new TaiKhoan("001", "An", 1000);\nTaiKhoan tk2 = new TaiKhoan("002", "Binh", 2000);\ntk1.laiSuatCoBan = 0.08;\nSystem.out.println(tk2.laiSuatCoBan + " - " + TaiKhoan.laiSuatCoBan);`,
    options: [
      "0.05 - 0.05",
      "0.05 - 0.08",
      "0.08 - 0.08",
      "Lỗi biên dịch vì không được truy cập biến `static` qua biến đối tượng `tk1`."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: `laiSuatCoBan` là biến `static` (biến dùng chung của toàn bộ lớp `TaiKhoan`), chỉ có DUY NHẤT một ô nhớ chung. Khi thay đổi thành `0.08`, mọi đối tượng (`tk1`, `tk2`) và tên lớp `TaiKhoan` đều thấy giá trị mới `0.08`.\n• A và B sai vì nghĩ mỗi đối tượng có bản sao riêng.\n• D sai: tuy nên gọi qua tên lớp (`TaiKhoan.laiSuatCoBan`), Java vẫn cho phép (chỉ cảnh báo) truy cập biến `static` qua biến đối tượng."
  },
  {
    id: "q39",
    topic: "Kế thừa & Đa hình",
    difficulty: "Trung bình",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Kết quả in ra của đoạn mã sau trong `AppNganHang.main` là gì?",
    codeSnippet: `TaiKhoan tk = new TaiKhoanTietKiem("TK01", "Lan", 1000, 12);\nboolean kq = tk.rutTien(500);\nSystem.out.println(kq + " - " + tk.getSoDu());`,
    options: [
      "true - 500.0",
      "true - 450.0",
      "false - 1000.0",
      "true - 400.0"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Biến `tk` có kiểu động (runtime type) là `TaiKhoanTietKiem`, nên `tk.rutTien(500)` gọi phiên bản ghi đè trong `TaiKhoanTietKiem`. Số tiền bị trừ là `500 * 1.1 = 550.0 <= 1000` -> rút thành công (`true`), số dư còn `1000 - 550 = 450.0`.\n• A sai vì tưởng gọi `rutTien` của lớp cha `TaiKhoan`.\n• C và D tính sai công thức phạt 10%."
  },
  {
    id: "q40",
    topic: "Kế thừa & Đa hình",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Xét đoạn mã trong `AppNganHang.main`, điều gì sẽ xảy ra khi chạy?",
    codeSnippet: `TaiKhoan[] ds = new TaiKhoan[2];\nds[0] = new TaiKhoan("001", "Minh", 5000);\nds[1] = new TaiKhoanTietKiem("002", "Minh", 8000, 6);\nfor (TaiKhoan tk : ds) {\n    TaiKhoanTietKiem tktk = (TaiKhoanTietKiem) tk;\n    System.out.println(tktk.getKyHan());\n}`,
    options: [
      "In ra `0` rồi in ra `6`.",
      "Lỗi biên dịch ở dòng ép kiểu `(TaiKhoanTietKiem) tk`.",
      "Ném ngoại lệ `ClassCastException` ngay ở phần tử đầu tiên `ds[0]`.",
      "Bỏ qua `ds[0]` và chỉ in ra `6`."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Ở vòng lặp đầu tiên, `tk` là `ds[0]` có kiểu thực tế là `TaiKhoan` (không phải `TaiKhoanTietKiem`). Việc ép kiểu xuống `(TaiKhoanTietKiem) tk` mà không kiểm tra `instanceof` sẽ ném `ClassCastException` lúc chạy.\n• A và D sai vì Java không tự gán kỳ hạn 0 hay tự bỏ qua lỗi ép kiểu.\n• B sai vì Downcasting hợp lệ về mặt cú pháp lúc biên dịch."
  },
  {
    id: "q41",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Trong lớp `KhachHang`, nếu khởi tạo `KhachHang kh = new KhachHang(\"Nam\", 2);` rồi gọi `kh.moTaiKhoan(...)` ĐÚNG 3 LẦN, điều gì xảy ra?",
    codeSnippet: `public void moTaiKhoan(TaiKhoan tk) {\n    dsTK[soTKHienTai++] = tk;\n}`,
    options: [
      "Mảng `dsTK` tự động mở rộng kích thước lên 3.",
      "Tài khoản thứ 3 ghi đè lên `dsTK[0]`.",
      "Lần gọi thứ 3 ném ngoại lệ `ArrayIndexOutOfBoundsException`.",
      "Lần gọi thứ 3 bị bỏ qua im lặng không báo lỗi."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Mảng trong Java có kích thước cố định (`dsTK` chỉ có 2 ô: chỉ số `0` và `1`). Vì phương thức `moTaiKhoan` không kiểm tra `if (soTKHienTai < dsTK.length)`, lần gọi thứ 3 truy cập `dsTK[2]` gây ra `ArrayIndexOutOfBoundsException`.\n• A sai vì mảng thuần (array) không tự co giãn như `ArrayList`.\n• B và D đều sai."
  },
  {
    id: "q42",
    topic: "Constructor & Copy",
    difficulty: "Nâng cao",
    type: "case-study",
    contextId: "ctx_nganhang",
    question: "Kết quả in ra của đoạn mã sau trong `AppNganHang.main` là gì?",
    codeSnippet: `TaiKhoan tk1 = new TaiKhoan("001", "An", 1000);\nTaiKhoan tk2 = new TaiKhoan(tk1);\nTaiKhoan tk3 = tk1;\ntk2.napTien(500);\ntk3.napTien(200);\nSystem.out.println((tk1 == tk2) + " " + (tk1 == tk3) + " " + tk1.getSoDu());`,
    options: [
      "true true 1700.0",
      "false true 1200.0",
      "false true 1700.0",
      "false false 1000.0"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng:\n• `tk2 = new TaiKhoan(tk1)` dùng Copy Constructor tạo đối tượng MỚI độc lập trên Heap -> `tk1 == tk2` là `false`, và `tk2.napTien(500)` chỉ tăng số dư của `tk2` (lên 1500), KHÔNG ảnh hưởng `tk1`.\n• `tk3 = tk1` là gán tham chiếu -> `tk1` và `tk3` trỏ cùng 1 đối tượng -> `tk1 == tk3` là `true`, và `tk3.napTien(200)` làm `tk1.getSoDu()` tăng từ 1000 lên `1200.0`.\n• A, C, D nhầm lẫn giữa copy constructor và gán tham chiếu."
  }
];
