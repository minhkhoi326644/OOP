// Bộ đề 2: Bài tập lý thuyết & Ôn tập trắc nghiệm CT176 (CBCC / CBGD / GiangDay) - 29 câu
window.OOP_CBCC_CONTEXTS = {
  ctx_cbcc: {
    id: "ctx_cbcc",
    title: "Ngữ cảnh: Lớp CBCC, CBGD & GiangDay (Đề CT176)",
    subtitle: "Kế thừa CBGD extends CBCC • Kết tập GiangDay has-a CBGD • Phạm vi truy cập & Đa hình",
    code: `// ==================== File: CBCC.java ====================
import java.util.Scanner;

public class CBCC {
    private String masocb;
    protected String hoten;
    double hesoluong;            // phạm vi default
    private int namsinh;
    public static int demCB = 0;

    public CBCC() {
        masocb = ""; hoten = ""; hesoluong = 2.34; namsinh = 1990;
        demCB++;
    }

    public CBCC(String ms, String ht, double hsl, int ns) {
        this.masocb = ms;
        this.hoten = ht;
        this.hesoluong = hsl;
        this.namsinh = ns;
        demCB++;
    }

    public CBCC(CBCC c) {
        this.masocb = c.masocb;
        this.hoten = c.hoten;
        this.hesoluong = c.hesoluong;
        this.namsinh = c.namsinh;
        demCB++;
    }

    public String getMasocb() { return masocb; }
    public double tienLuong() { return hesoluong * 1800000; }

    public void nhap() {
        Scanner sc = new Scanner(System.in);
        masocb = sc.nextLine();
        hoten = sc.nextLine();
        hesoluong = sc.nextDouble();
        namsinh = sc.nextInt();
    }

    public void in() {
        System.out.println(masocb + " - " + hoten + " - Luong: " + tienLuong());
    }
}

// ==================== File: CBGD.java ====================
public class CBGD extends CBCC {
    private int nambdgd;         // năm bắt đầu giảng dạy
    private String hocvi;

    public CBGD() {
        super();
        nambdgd = 2015;
        hocvi = "ThS";
    }

    public CBGD(String ms, String ht, double hsl, int ns, int nambd, String hv) {
        super(ms, ht, hsl, ns);
        this.nambdgd = nambd;
        this.hocvi = hv;
    }

    public CBGD(CBGD g) {
        super(g);
        this.nambdgd = g.nambdgd;
        this.hocvi = g.hocvi;
    }

    public void ganThongTin(int nambd, String hv) {
        this.nambdgd = nambd;
        this.hocvi = hv;
    }

    @Override
    public double tienLuong() {
        return super.tienLuong() + (hocvi.equals("TS") ? 2000000 : 1000000);
    }

    @Override
    public void in() {
        super.in();
        System.out.println("Hoc vi: " + hocvi + ", Nam BDGD: " + nambdgd);
    }
}

// ==================== File: GiangDay.java ====================
public class GiangDay {
    private String mon;
    private String lop;
    private int hocky;
    private CBGD giaovien;

    public GiangDay(String mon, String lop, int hocky, CBGD gv) {
        this.mon = mon;
        this.lop = lop;
        this.hocky = hocky;
        this.giaovien = new CBGD(gv); // Deep copy
    }

    public CBGD layGiaoVien() {
        return giaovien;
    }

    public void in() {
        System.out.println("Mon: " + mon + " - Lop: " + lop + " - HK: " + hocky);
        giaovien.in();
    }
}`
  }
};

window.OOP_CBCC_QUESTIONS = [
  {
    id: "cb1",
    deck: "cbcc",
    topic: "Lý thuyết & Cú pháp",
    question: "Cho các hàm `Ham1`..`Ham4` dưới đây trong cùng một lớp. Cặp hàm nào NẠP CHỒNG (Overloading) HỢP LỆ?",
    codeSnippet: `void Ham1(int a, double b) {}\nint Ham1(int a, double b) { return 0; }\nvoid Ham2(int a, int b) {}\nvoid Ham2(double a, int b) {}`,
    contextId: null,
    options: [
      "Cặp Ham1 hợp lệ, cặp Ham2 không hợp lệ.",
      "Cặp Ham2 hợp lệ, cặp Ham1 bị lỗi biên dịch vì trùng danh sách tham số (chỉ khác kiểu trả về).",
      "Cả hai cặp Ham1 và Ham2 đều hợp lệ.",
      "Cả hai cặp đều bị lỗi biên dịch."
    ],
    correctIndex: 1,
    explanation: "Nạp chồng yêu cầu KHÁC danh sách tham số. Cặp `Ham2` có `(int, int)` và `(double, int)` nên hợp lệ; cặp `Ham1` giống hệt `(int, double)` nên báo lỗi biên dịch."
  },
  {
    id: "cb2",
    deck: "cbcc",
    topic: "Lý thuyết & Cú pháp",
    question: "Kết quả in ra màn hình của đoạn mã sau là gì?",
    codeSnippet: `static int Ham3(int x) {\n    x = x + 5;\n    return x;\n}\npublic static void main(String[] args) {\n    int n = 10;\n    Ham3(n);\n    System.out.println(n + " " + Ham3(n));\n}`,
    contextId: null,
    options: ["15 20", "10 15", "15 15", "10 10"],
    correctIndex: 1,
    explanation: "Gọi `Ham3(n)` lần 1 không làm thay đổi `n` (truyền tham trị), nên `n` vẫn là `10`. `Ham3(n)` lần 2 trả về `10 + 5 = 15` -> in `10 15`."
  },
  {
    id: "cb3",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Trong lớp `CBCC`, có bao nhiêu phương thức xây dựng (Constructor) được định nghĩa?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: ["1", "2", "3", "4"],
    correctIndex: 2,
    explanation: "Lớp `CBCC` có 3 constructor: mặc định `CBCC()`, 4 tham số `CBCC(String, String, double, int)`, và sao chép `CBCC(CBCC)`."
  },
  {
    id: "cb4",
    deck: "cbcc",
    topic: "Phạm vi truy cập",
    question: "Trong một lớp `Main` ở CÙNG package với `CBCC`, câu lệnh nào sau đây GÂY LỖI BIÊN DỊCH?",
    codeSnippet: `CBCC c = new CBCC("CB01", "An", 3.0, 1985);`,
    contextId: "ctx_cbcc",
    options: [
      "System.out.println(c.hoten);",
      "System.out.println(c.hesoluong);",
      "System.out.println(c.masocb);",
      "System.out.println(c.getMasocb());"
    ],
    correctIndex: 2,
    explanation: "`masocb` là `private` nên chỉ truy cập được bên trong lớp `CBCC`. Ở cùng package, `hoten` (`protected`), `hesoluong` (`default`) và `getMasocb()` (`public`) đều hợp lệ."
  },
  {
    id: "cb5",
    deck: "cbcc",
    topic: "Lý thuyết & Cú pháp",
    question: "Với đối tượng `CBCC c`, câu lệnh `System.out.println(c.in());` sẽ gây ra điều gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "In thông tin cán bộ rồi in thêm dòng trống.",
      "Lỗi biên dịch vì hàm `in()` trả về kiểu `void`.",
      "In ra địa chỉ vùng nhớ của đối tượng `c`.",
      "Lỗi lúc chạy (RuntimeException)."
    ],
    correctIndex: 1,
    explanation: "`c.in()` có kiểu trả về là `void` nên không thể truyền làm đối số cho `System.out.println(...)`."
  },
  {
    id: "cb6",
    deck: "cbcc",
    topic: "Mảng & Static",
    question: "Giả sử ban đầu `CBCC.demCB == 0`. Sau khi chạy đoạn mã sau, `CBCC.demCB` có giá trị bao nhiêu?",
    codeSnippet: `CBCC c1 = new CBCC();\nCBCC c2 = new CBCC("CB02", "Binh", 3.0, 1988);\nCBCC c3 = c2;\nCBCC c4 = new CBCC(c2);`,
    contextId: "ctx_cbcc",
    options: ["2", "3", "4", "1"],
    correctIndex: 1,
    explanation: "`c1`, `c2`, `c4` đều gọi constructor của `CBCC` (3 lần tăng `demCB`). `c3 = c2` chỉ gán tham chiếu, không gọi constructor -> tổng `demCB = 3`."
  },
  {
    id: "cb7",
    deck: "cbcc",
    topic: "Mảng & Static",
    question: "Câu lệnh nào sau đây hợp lệ khi gọi phương thức của lớp `CBCC`?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "double l = CBCC.tienLuong();",
      "CBCC.in();",
      "CBCC c = new CBCC(); double l = c.tienLuong();",
      "CBCC.nhap();"
    ],
    correctIndex: 2,
    explanation: "`tienLuong()`, `in()`, `nhap()` đều là phương thức non-static nên bắt buộc phải gọi qua một đối tượng `c`, không thể gọi qua tên lớp `CBCC`."
  },
  {
    id: "cb8",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Cho `CBCC c1 = new CBCC(\"CB01\", \"An\", 2.5, 1990); CBCC c2 = new CBCC(c1);`. Biểu thức `c1 == c2` trả về kết quả nào?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: ["true", "false", "Lỗi biên dịch", "null"],
    correctIndex: 1,
    explanation: "`c2` được tạo bằng từ khóa `new CBCC(c1)` nên là một đối tượng mới nằm ở địa chỉ khác với `c1` trên Heap -> `c1 == c2` là `false`."
  },
  {
    id: "cb9",
    deck: "cbcc",
    topic: "Mảng & Static",
    question: "Cho mảng `CBCC[] ds = new CBCC[3]; ds[0] = new CBCC();`. Câu lệnh `ds[1].in();` sẽ gây ra lỗi gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "ArrayIndexOutOfBoundsException",
      "NullPointerException",
      "ClassCastException",
      "Lỗi biên dịch"
    ],
    correctIndex: 1,
    explanation: "`ds[1]` chưa được khởi tạo đối tượng bằng `new` nên đang mang giá trị `null`. Gọi phương thức trên `null` gây `NullPointerException`."
  },
  {
    id: "cb10",
    deck: "cbcc",
    topic: "Phạm vi truy cập",
    question: "Nếu có lớp `Test` nằm ở KHÁC package với `CBCC` (không kế thừa `CBCC`), thành phần nào của `CBCC` vẫn truy cập được từ `Test`?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "hoten và hesoluong",
      "masocb và namsinh",
      "demCB, getMasocb(), tienLuong(), nhap(), in()",
      "Không truy cập được thành phần nào"
    ],
    correctIndex: 2,
    explanation: "Khác package và không kế thừa chỉ truy cập được các thành phần `public`."
  },
  {
    id: "cb11",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Lớp `CBGD` kế thừa từ lớp `CBCC`. Tổng số thuộc tính (instance variable) mà một đối tượng `CBGD` sở hữu là bao nhiêu?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: ["2", "4", "6", "5"],
    correctIndex: 2,
    explanation: "`CBGD` có 4 thuộc tính kế thừa từ `CBCC` (`masocb`, `hoten`, `hesoluong`, `namsinh`) + 2 thuộc tính riêng (`nambdgd`, `hocvi`) = 6 thuộc tính instance."
  },
  {
    id: "cb12",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Trong constructor `CBGD(CBGD g)`, câu lệnh `super(g);` có ý nghĩa gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Gọi constructor sao chép `CBCC(CBCC c)` của lớp cha (Upcasting `g` sang `CBCC`) để sao chép các thuộc tính kế thừa.",
      "Gọi lại chính `CBGD(CBGD g)` tạo vòng lặp vô hạn.",
      "Lỗi biên dịch vì `CBCC` không có constructor nhận tham số `CBGD`.",
      "Gán địa chỉ `this = g`."
    ],
    correctIndex: 0,
    explanation: "Vì `CBGD` là lớp con của `CBCC`, truyền `g` vào `super(g)` sẽ khớp hoàn hảo với `CBCC(CBCC c)` nhờ Upcasting."
  },
  {
    id: "cb13",
    deck: "cbcc",
    topic: "Phạm vi truy cập",
    question: "Bên trong một phương thức của lớp `CBGD`, câu lệnh nào sau đây BỊ LỖI BIÊN DỊCH?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "System.out.println(this.hoten);",
      "System.out.println(this.masocb);",
      "System.out.println(this.getMasocb());",
      "System.out.println(this.hocvi);"
    ],
    correctIndex: 1,
    explanation: "`masocb` khai báo `private` ở lớp cha `CBCC` nên lớp con `CBGD` không thể truy cập trực tiếp `this.masocb` (phải dùng `getMasocb()`)."
  },
  {
    id: "cb14",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Kết quả in ra của đoạn mã sau là gì?",
    codeSnippet: `CBCC cb = new CBGD("GV01", "Chi", 2.0, 1985, 2012, "TS");\nSystem.out.println(cb.tienLuong());`,
    contextId: "ctx_cbcc",
    options: [
      "3600000.0",
      "5600000.0",
      "4600000.0",
      "Lỗi biên dịch"
    ],
    correctIndex: 1,
    explanation: "Đa hình động gọi `CBGD.tienLuong()`: `2.0 * 1800000 + 2000000 (vì hocvi là TS) = 5600000.0`."
  },
  {
    id: "cb15",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Điều gì xảy ra khi biên dịch đoạn mã sau?",
    codeSnippet: `CBCC cb = new CBGD("GV01", "Chi", 2.0, 1985, 2012, "TS");\ncb.ganThongTin(2015, "PGS");`,
    contextId: "ctx_cbcc",
    options: [
      "Chạy bình thường và cập nhật học vị thành PGS.",
      "Lỗi biên dịch vì biến `cb` có kiểu khai báo là `CBCC`, mà lớp `CBCC` không có phương thức `ganThongTin`.",
      "Lỗi `ClassCastException` lúc chạy.",
      "Lỗi `NullPointerException` lúc chạy."
    ],
    correctIndex: 1,
    explanation: "Trình biên dịch kiểm tra phương thức dựa trên kiểu khai báo (`CBCC`). Muốn gọi phương thức riêng của `CBGD`, cần ép kiểu `((CBGD) cb).ganThongTin(2015, \"PGS\");`."
  },
  {
    id: "cb16",
    deck: "cbcc",
    topic: "Mảng & Static",
    question: "Giả sử ban đầu `CBCC.demCB == 0`. Sau khi chạy `CBGD g1 = new CBGD(); CBGD g2 = new CBGD(g1);`, giá trị `CBCC.demCB` là bao nhiêu?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: ["0", "1", "2", "4"],
    correctIndex: 2,
    explanation: "Cả 2 constructor của `CBGD` đều gọi `super()` / `super(g)` tới constructor của `CBCC`, mỗi lần tăng `demCB` lên 1 -> kết quả là `2`."
  },
  {
    id: "cb17",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Mối quan hệ giữa lớp `GiangDay` và lớp `CBGD` là gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Quan hệ kế thừa (is-a)",
      "Quan hệ kết tập / hợp thành (has-a)",
      "Quan hệ đa thừa kế",
      "Quan hệ triển khai interface"
    ],
    correctIndex: 1,
    explanation: "`GiangDay` có thuộc tính `private CBGD giaovien;` -> đây là quan hệ `has-a` (kết tập/hợp thành)."
  },
  {
    id: "cb18",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Trong constructor `GiangDay`, việc viết `this.giaovien = new CBGD(gv);` thay vì `this.giaovien = gv;` nhằm mục đích gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Để thực hiện sao chép sâu (Deep Copy), đảm bảo thay đổi biến `gv` bên ngoài không làm ảnh hưởng đến `giaovien` bên trong `GiangDay`.",
      "Để tiết kiệm bộ nhớ hơn.",
      "Vì Java cấm viết `this.giaovien = gv;`.",
      "Để giảm biến đếm `demCB`."
    ],
    correctIndex: 0,
    explanation: "Dùng `new CBGD(gv)` tạo bản sao độc lập (Deep Copy) cho thuộc tính `giaovien`, bảo vệ tính đóng gói của đối tượng `GiangDay`."
  },
  {
    id: "cb19",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Cho `GiangDay gd = new GiangDay(\"CT176\", \"DI22\", 1, gv);`. Cách lấy mã số cán bộ của giáo viên giảng dạy lớp này là gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "gd.giaovien.masocb",
      "gd.layGiaoVien().getMasocb()",
      "gd.getMasocb()",
      "GiangDay.layGiaoVien().getMasocb()"
    ],
    correctIndex: 1,
    explanation: "`giaovien` là `private` trong `GiangDay` nên phải gọi `gd.layGiaoVien()`, sau đó gọi `getMasocb()` (kế thừa `public` từ `CBCC`)."
  },
  {
    id: "cb20",
    deck: "cbcc",
    topic: "Lý thuyết & Cú pháp",
    question: "Nếu gọi `gd.in()` trên đối tượng `GiangDay gd`, phương thức `in()` nào sẽ được gọi trong dòng `giaovien.in();`?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Chỉ gọi `CBCC.in()`.",
      "Gọi `CBGD.in()`, bên trong đó gọi `super.in()` (của `CBCC`) rồi in thêm học vị và năm BĐGD.",
      "Gọi đệ quy chính `GiangDay.in()`.",
      "Không in gì vì `in()` là `void`."
    ],
    correctIndex: 1,
    explanation: "`giaovien` là đối tượng `CBGD` nên gọi `CBGD.in()`, hàm này in thông tin cơ bản qua `super.in()` và in tiếp học vị + năm bắt đầu giảng dạy."
  },
  {
    id: "cb21",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Phát biểu nào sau đây ĐÚNG về quan hệ giữa `CBCC`, `CBGD` và `GiangDay`?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "`CBGD` is-a `CBCC`, và `GiangDay` has-a `CBGD`.",
      "`CBGD` has-a `CBCC`, và `GiangDay` is-a `CBGD`.",
      "`CBCC` is-a `CBGD`, và `GiangDay` is-a `CBCC`.",
      "Cả ba lớp đều độc lập, không có quan hệ."
    ],
    correctIndex: 0,
    explanation: "`CBGD extends CBCC` là quan hệ kế thừa `is-a`; `GiangDay` chứa thuộc tính `CBGD giaovien` là quan hệ kết tập `has-a`."
  },
  {
    id: "cb22",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Giả sử tạo thêm lớp `class GiangVienHD extends CBGD`. Khai báo nào sau đây HỢP LỆ (Upcasting)?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "CBCC x = new GiangVienHD();",
      "GiangVienHD x = new CBCC();",
      "CBGD x = new CBCC();",
      "GiangDay x = new CBGD();"
    ],
    correctIndex: 0,
    explanation: "Kế thừa bắc cầu: `GiangVienHD` là lớp con của `CBGD` và cũng là lớp cháu của `CBCC` -> Upcasting `CBCC x = new GiangVienHD();` hoàn toàn hợp lệ."
  },
  {
    id: "cb23",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Điều gì xảy ra khi chạy đoạn mã ép kiểu sau?",
    codeSnippet: `CBCC c = new CBCC("CB01", "An", 2.34, 1990);\nCBGD g = (CBGD) c;`,
    contextId: "ctx_cbcc",
    options: [
      "Biên dịch thành công và chạy bình thường.",
      "Lỗi biên dịch ở dòng `(CBGD) c`.",
      "Biên dịch thành công nhưng khi chạy ném ngoại lệ `ClassCastException`.",
      "Tự động tạo đối tượng `CBGD` mới với học vị mặc định."
    ],
    correctIndex: 2,
    explanation: "Đối tượng thực tế mà `c` trỏ tới là `CBCC` thuần, không phải `CBGD` -> ép kiểu xuống `(CBGD) c` sẽ gây `ClassCastException` lúc runtime."
  },
  {
    id: "cb24",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Để ép kiểu an toàn một biến `CBCC c` sang `CBGD` rồi gọi `ganThongTin(...)`, nên kiểm tra điều kiện nào trước?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "if (c == CBGD)",
      "if (c instanceof CBGD)",
      "if (c.equals(CBGD))",
      "if (typeof c == 'CBGD')"
    ],
    correctIndex: 1,
    explanation: "Toán tử `instanceof` kiểm tra xem đối tượng thực tế lúc chạy có phải là thể hiện của `CBGD` (hoặc lớp con của `CBGD`) hay không."
  },
  {
    id: "cb25",
    deck: "cbcc",
    topic: "Kế thừa & Đa hình",
    question: "Trong `CBGD`, nếu ta thay đổi phạm vi truy cập của phương thức ghi đè `tienLuong()` từ `public` xuống `protected` thì điều gì xảy ra?",
    codeSnippet: `@Override\nprotected double tienLuong() { return super.tienLuong() + 1000000; }`,
    contextId: "ctx_cbcc",
    options: [
      "Biên dịch bình thường.",
      "Lỗi biên dịch vì không được thu hẹp phạm vi truy cập của phương thức khi ghi đè (`protected` hẹp hơn `public`).",
      "Chạy bình thường nhưng chỉ gọi được trong cùng package.",
      "Gây lỗi `NullPointerException`."
    ],
    correctIndex: 1,
    explanation: "Quy tắc ghi đè (Overriding): phạm vi truy cập ở lớp con không được hẹp hơn lớp cha (`public` ở `CBCC` thì `CBGD` bắt buộc phải là `public`)."
  },
  {
    id: "cb26",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Nếu lớp `CBCC` KHÔNG định nghĩa constructor mặc định `CBCC()` (chỉ giữ lại constructor 4 tham số), và lớp `CBGD` viết `public CBGD() { hocvi = \"ThS\"; }` (không gọi `super(...)`), điều gì xảy ra?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Biên dịch thành công, Java tự gán các thuộc tính cha bằng mặc định.",
      "Lỗi biên dịch vì Java tự chèn `super();` nhưng `CBCC` không còn constructor không tham số.",
      "Lỗi lúc chạy (RuntimeException).",
      "Biên dịch thành công nếu `hocvi` là `public`."
    ],
    correctIndex: 1,
    explanation: "Khi lớp cha đã tự định nghĩa constructor có tham số, Java sẽ KHÔNG tự sinh constructor mặc định. Lớp con gọi ngầm `super();` sẽ báo lỗi biên dịch."
  },
  {
    id: "cb27",
    deck: "cbcc",
    topic: "Mảng & Static",
    question: "Cho mảng `CBCC[] ds = new CBCC[3];` chứa 1 `CBCC` và 2 `CBGD`. Vòng lặp nào tính đúng tổng tiền lương của cả 3 cán bộ?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "double tong = 0; for (int i = 0; i <= ds.length; i++) tong += ds[i].tienLuong();",
      "double tong = 0; for (int i = 0; i < ds.length; i++) tong += ds[i].tienLuong();",
      "double tong = 0; for (int i = 0; i < ds.length; i++) tong += CBCC.tienLuong();",
      "double tong = 0; for (int i = 0; i < ds.length; i++) tong += ((CBGD) ds[i]).tienLuong();"
    ],
    correctIndex: 1,
    explanation: "B đúng: duyệt `i < ds.length` và tận dụng đa hình `ds[i].tienLuong()`. A vượt chỉ số mảng (`<=`); C gọi non-static qua tên lớp; D ép `CBCC` sang `CBGD` gây `ClassCastException`."
  },
  {
    id: "cb28",
    deck: "cbcc",
    topic: "Lý thuyết & Cú pháp",
    question: "Phương thức `tienLuong()` trong `CBCC` và `tienLuong()` trong `CBGD` thể hiện kỹ thuật nào của OOP?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Nạp chồng phương thức (Method Overloading)",
      "Ghi đè phương thức (Method Overriding)",
      "Sao chép cạn (Shallow Copy)",
      "Che giấu biến tĩnh (Static Hiding)"
    ],
    correctIndex: 1,
    explanation: "Hai phương thức nằm ở lớp cha và lớp con, có cùng tên, cùng danh sách tham số rỗng và cùng kiểu trả về `double` -> đây là Method Overriding."
  },
  {
    id: "cb29",
    deck: "cbcc",
    topic: "Constructor & Copy",
    question: "Nếu muốn viết thêm hàm `ganThongTin(String hv)` bên cạnh `ganThongTin(int nambd, String hv)` trong cùng lớp `CBGD`, đây là kỹ thuật gì?",
    codeSnippet: null,
    contextId: "ctx_cbcc",
    options: [
      "Ghi đè phương thức (Overriding)",
      "Nạp chồng phương thức (Overloading)",
      "Lớp trừu tượng (Abstract)",
      "Ép kiểu xuống (Downcasting)"
    ],
    correctIndex: 1,
    explanation: "Trong cùng một lớp `CBGD`, hai phương thức cùng tên `ganThongTin` nhưng khác số lượng và kiểu tham số là kỹ thuật Nạp chồng phương thức (Overloading)."
  }
];
