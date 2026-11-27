// Bộ đề 1: Đề cương ôn tập OOP với Java (CT176) - 50 câu hoàn chỉnh
window.OOP_DECUONG_CONTEXTS = {
  ctx_ltv: {
    id: "ctx_ltv",
    title: "Ngữ cảnh: LapTrinhVien, LTVJava & LTVPython (package goi1)",
    subtitle: "Kế thừa, Phạm vi truy cập, Static, Final, Đa hình & Copy Constructor",
    code: `// ==================== File: goi1/LapTrinhVien.java ====================
package goi1;
import java.util.Scanner;

public class LapTrinhVien {
    private String cccd;
    protected String hoTen;
    double heSoLuong;             // phạm vi default
    public String ngonNgu;

    public LapTrinhVien() {
        cccd = ""; hoTen = ""; heSoLuong = 2.34; ngonNgu = "Java";
    }

    public LapTrinhVien(String cccd, String hoTen, double hsl, String nn) {
        this.cccd = cccd;
        this.hoTen = hoTen;
        this.heSoLuong = hsl;
        this.ngonNgu = nn;
    }

    public LapTrinhVien(LapTrinhVien ltv) {
        this.cccd = ltv.cccd;
        this.hoTen = ltv.hoTen;
        this.heSoLuong = ltv.heSoLuong;
        this.ngonNgu = ltv.ngonNgu;
    }

    public String getCCCD() { return cccd; }

    public double tinhLuong() {
        return heSoLuong * 2000000;
    }

    public void nhap() {
        Scanner sc = new Scanner(System.in);
        cccd = sc.nextLine();
        hoTen = sc.nextLine();
        heSoLuong = sc.nextDouble();
        sc.nextLine();
        ngonNgu = sc.nextLine();
    }

    public void in() {
        System.out.println(cccd + " - " + hoTen + " - " + ngonNgu + " - Luong: " + tinhLuong());
    }
}

// ==================== File: goi1/LTVJava.java ====================
package goi1;

public class LTVJava extends LapTrinhVien {
    private String chuyenNganh;
    private int soNamKN;

    public LTVJava(String cccd, String hoTen, double hsl, String cn, int kn) {
        super(cccd, hoTen, hsl, "Java");
        this.chuyenNganh = cn;
        this.soNamKN = kn;
    }

    @Override
    public double tinhLuong() {
        return super.tinhLuong() + soNamKN * 1000000;
    }

    @Override
    public void in() {
        super.in();
        System.out.println("Chuyen nganh: " + chuyenNganh + ", KN: " + soNamKN + " nam");
    }

    public void vietSpringBoot() {
        System.out.println(hoTen + " dang code Spring Boot.");
    }
}

// ==================== File: goi1/LTVPython.java ====================
package goi1;

public class LTVPython extends LapTrinhVien {
    public final static String chuyenNganh = "AI & Data Science";
    public static int soLuong = 0;

    public LTVPython(String cccd, String hoTen, double hsl) {
        super(cccd, hoTen, hsl, "Python");
        soLuong++;
    }

    public LTVPython(LTVPython p) {
        super(p);
        soLuong++;
    }
}`
  },
  ctx_congtyweb: {
    id: "ctx_congtyweb",
    title: "Ngữ cảnh: CongTyWeb (Kết tập mảng đối tượng LapTrinhVien[])",
    subtitle: "Quan hệ has-a, Mảng đa hình, NullPointerException, Deep Copy & Arrays.copyOf",
    code: `// ==================== File: goi1/CongTyWeb.java ====================
package goi1;
import java.util.Arrays;

public class CongTyWeb {
    private String tenCT;
    private LapTrinhVien[] ltv;
    private int soLuong;

    public CongTyWeb(String tenCT, int max) {
        this.tenCT = tenCT;
        this.ltv = new LapTrinhVien[max];
        this.soLuong = 0;
    }

    public CongTyWeb(CongTyWeb c) {
        this.tenCT = c.tenCT;
        this.soLuong = c.soLuong;
        this.ltv = c.ltv; // Lưu ý: Sao chép cạn!
    }

    public void themLTV(LapTrinhVien x) {
        if (soLuong == ltv.length) {
            ltv = Arrays.copyOf(ltv, ltv.length + 1);
        }
        ltv[soLuong++] = x;
    }

    public void in() {
        System.out.println("Cong ty: " + tenCT);
        for (int i = 0; i < soLuong; i++) {
            ltv[i].in();
        }
    }
}`
  }
};

window.OOP_DECUONG_QUESTIONS = [
  {
    id: "dc1",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Kiểu dữ liệu nào sau đây KHÔNG phải là kiểu dữ liệu nguyên thủy (primitive type) trong Java?",
    codeSnippet: null,
    contextId: null,
    options: ["int", "boolean", "String", "char"],
    correctIndex: 2,
    explanation: "`String` là một lớp (kiểu tham chiếu - Reference type) trong gói `java.lang`, không phải kiểu nguyên thủy. 8 kiểu nguyên thủy của Java gồm: `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`."
  },
  {
    id: "dc2",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Câu lệnh khai báo và khởi tạo biến nào sau đây HỢP LỆ trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "byte b = 128;",
      "int i = 10000000000;",
      "float f = 10.5;",
      "double d = 10.5f;"
    ],
    correctIndex: 3,
    explanation: "`double d = 10.5f;` hợp lệ vì Java tự động ép kiểu mở rộng từ `float` sang `double`. `byte` chỉ chứa từ -128 đến 127; `10000000000` vượt quá phạm vi `int`; `10.5` mặc định là `double` nên gán cho `float` bị lỗi biên dịch."
  },
  {
    id: "dc3",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Cách khai báo và khởi tạo mảng nào sau đây là ĐÚNG cú pháp Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "int a[] = new int[5];",
      "float b[] = new float[3]{1.0f, 2.0f, 3.0f};",
      "double[5] c = new double[5];",
      "boolean d[2] = {true, false};"
    ],
    correctIndex: 0,
    explanation: "`int a[] = new int[5];` đúng cú pháp Java. B sai vì đã có danh sách `{...}` thì không ghi kích thước `[3]`. C và D sai vì không được ghi kích thước ở vế trái khai báo."
  },
  {
    id: "dc4",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Khai báo tiêu đề phương thức (hàm) nào sau đây ĐÚNG cú pháp Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "public static void tinhTong(int a, int b)",
      "public static void tinhTong(int a, b)",
      "public static void int tinhTong(int a, int b)",
      "public static tinhTong(int a, int b)"
    ],
    correctIndex: 0,
    explanation: "Mỗi tham số trong Java phải khai báo tường minh kiểu dữ liệu (`int a, int b`), và hàm chỉ có đúng 1 kiểu trả về (`void` hoặc kiểu dữ liệu cụ thể)."
  },
  {
    id: "dc5",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Kết quả in ra màn hình của đoạn mã sau là gì?",
    codeSnippet: `static void doiGiaTri(int x) {\n    x = 10;\n}\npublic static void main(String[] args) {\n    int a = 5;\n    doiGiaTri(a);\n    System.out.println(a);\n}`,
    contextId: null,
    options: ["5", "10", "0", "Lỗi biên dịch"],
    correctIndex: 0,
    explanation: "Java luôn truyền tham trị (pass-by-value). Với kiểu nguyên thủy `int`, thay đổi tham số hình thức `x` không ảnh hưởng đến biến gốc `a`."
  },
  {
    id: "dc6",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Kết quả in ra màn hình của đoạn mã sau là gì?",
    codeSnippet: `static void suaMang(int[] a) {\n    a[0] = 99;\n}\npublic static void main(String[] args) {\n    int[] arr = {1, 2, 3};\n    suaMang(arr);\n    System.out.println(arr[0] + " " + arr[1] + " " + arr[2]);\n}`,
    contextId: null,
    options: ["1 2 3", "99 2 3", "99 99 99", "Lỗi biên dịch"],
    correctIndex: 1,
    explanation: "Mảng là đối tượng tham chiếu; tham số `a` nhận bản sao địa chỉ vùng nhớ của `arr`, nên `a[0] = 99` thay đổi trực tiếp phần tử đầu tiên của mảng gốc."
  },
  {
    id: "dc7",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Kết quả in ra của đoạn mã so sánh chuỗi sau là gì?",
    codeSnippet: `String s1 = "Java";\nString s2 = new String("Java");\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));`,
    contextId: null,
    options: ["true true", "false true", "true false", "false false"],
    correctIndex: 1,
    explanation: "`s1` nằm trong String Pool, `s2` tạo đối tượng mới trên Heap -> khác địa chỉ nên `s1 == s2` là `false`. Nội dung giống nhau nên `s1.equals(s2)` là `true`."
  },
  {
    id: "dc8",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Trong lập trình hướng đối tượng (OOP), một đối tượng (Object) được định nghĩa chính xác nhất là gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Một thực thể cụ thể bao gồm trạng thái (thuộc tính) và hành vi (phương thức), được tạo ra từ một lớp.",
      "Một tập hợp các hàm toàn cục dùng chung.",
      "Một kiểu dữ liệu nguyên thủy giống int hoặc double.",
      "Một tệp mã nguồn có đuôi .java."
    ],
    correctIndex: 0,
    explanation: "Đối tượng (Object) là một thể hiện (instance) cụ thể của một lớp (Class), đóng gói trạng thái (thuộc tính/dữ liệu) và hành vi (phương thức)."
  },
  {
    id: "dc9",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Khái niệm \"Đặc trưng hóa\" (Specialization) trong OOP là gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Quá trình gom các đặc điểm chung của nhiều lớp để tạo ra một lớp cha tổng quát.",
      "Quá trình xây dựng lớp con cụ thể hơn từ một lớp cha tổng quát bằng cách bổ sung thuộc tính và phương thức riêng.",
      "Quá trình che giấu thuộc tính bằng từ khóa private.",
      "Quá trình xóa bỏ các phương thức không dùng đến."
    ],
    correctIndex: 1,
    explanation: "Đặc trưng hóa (Specialization) đi từ tổng quát đến cụ thể (tạo lớp con từ lớp cha). Ngược lại là Tổng quát hóa (Generalization)."
  },
  {
    id: "dc10",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Mục đích chính của tính Thừa kế (Inheritance) trong OOP là gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Cho phép lớp con sử dụng lại thuộc tính, phương thức của lớp cha và mở rộng/tùy biến thêm hành vi mới.",
      "Ẩn toàn bộ dữ liệu của chương trình.",
      "Chạy nhiều luồng song song.",
      "Thay thế hoàn toàn việc dùng mảng."
    ],
    correctIndex: 0,
    explanation: "Thừa kế giúp tái sử dụng mã nguồn (code reuse), tổ chức phân cấp lớp theo quan hệ `is-a` và làm nền tảng cho tính đa hình."
  },
  {
    id: "dc11",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Nạp chồng phương thức (Method Overloading) trong Java là gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Lớp con viết lại phương thức của lớp cha với cùng danh sách tham số.",
      "Trong cùng một lớp có nhiều phương thức cùng tên nhưng khác danh sách tham số (số lượng, kiểu hoặc thứ tự tham số).",
      "Hai phương thức cùng tên, cùng tham số nhưng chỉ khác kiểu trả về.",
      "Khai báo phương thức với từ khóa static."
    ],
    correctIndex: 1,
    explanation: "Overloading diễn ra trong cùng một lớp (hoặc lớp con thêm bản khác tham số): cùng tên, KHÁC danh sách tham số. Chỉ khác kiểu trả về là lỗi biên dịch."
  },
  {
    id: "dc12",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Nạp đè / Ghi đè phương thức (Method Overriding) xảy ra khi nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Khi viết 2 hàm cùng tên khác tham số trong cùng một lớp.",
      "Khi khai báo biến cục bộ trùng tên thuộc tính.",
      "Khi lớp con định nghĩa lại phương thức đã có ở lớp cha với cùng tên và cùng danh sách tham số.",
      "Khi một lớp có nhiều constructor."
    ],
    correctIndex: 2,
    explanation: "Overriding xảy ra trong quan hệ kế thừa: lớp con cài đặt lại phương thức của lớp cha với cùng chữ ký (tên + danh sách tham số) để thực hiện hành vi riêng."
  },
  {
    id: "dc13",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Điều kiện nào sau đây BẮT BUỘC khi tái định nghĩa (override) một phương thức ở lớp con?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Phạm vi truy cập ở lớp con phải hẹp hơn lớp cha.",
      "Phương thức ở lớp cha phải khai báo private hoặc final.",
      "Danh sách tham số phải khác với lớp cha.",
      "Cùng tên, cùng danh sách tham số, kiểu trả về tương thích và phạm vi truy cập không được hẹp hơn lớp cha."
    ],
    correctIndex: 3,
    explanation: "Khi override, phạm vi truy cập ở lớp con chỉ được bằng hoặc rộng hơn lớp cha (vd `protected` -> `protected` hoặc `public`). Không thể override phương thức `private`, `final`, hoặc `static`."
  },
  {
    id: "dc14",
    deck: "decuong",
    topic: "Phạm vi truy cập",
    question: "Tính Bao gói (Encapsulation) trong Java thường được thực hiện như thế nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Khai báo tất cả thuộc tính là public để truy cập trực tiếp.",
      "Khai báo thuộc tính là private và cung cấp các phương thức public (getter/setter) để kiểm soát truy cập.",
      "Khai báo tất cả phương thức là abstract.",
      "Đặt tất cả các lớp vào chung một file .java."
    ],
    correctIndex: 1,
    explanation: "Bao gói che giấu dữ liệu nội bộ (`private`) và chỉ cho phép tương tác qua giao diện công khai (`public`) có kiểm tra hợp lệ."
  },
  {
    id: "dc15",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Phát biểu nào ĐÚNG về tính đơn thừa kế (Single Inheritance) của lớp trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Mỗi lớp trong Java chỉ được kế thừa (extends) trực tiếp từ tối đa một lớp cha.",
      "Một lớp cha chỉ được có duy nhất một lớp con.",
      "Java không hỗ trợ kế thừa nhiều cấp (A -> B -> C).",
      "Mỗi lớp chỉ được triển khai (implements) tối đa một interface."
    ],
    correctIndex: 0,
    explanation: "Java chỉ cho phép đơn kế thừa lớp (`class B extends A`), nhưng một lớp cha có thể có nhiều lớp con, hỗ trợ kế thừa nhiều cấp và đa triển khai `interface`."
  },
  {
    id: "dc16",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Phát biểu nào sau đây ĐÚNG về lớp trừu tượng (`abstract class`) trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Lớp trừu tượng không thể có constructor.",
      "Có thể tạo đối tượng trực tiếp từ lớp trừu tượng bằng từ khóa new.",
      "Không thể tạo đối tượng trực tiếp bằng new; có thể chứa cả phương thức trừu tượng lẫn phương thức thường.",
      "Mọi phương thức trong lớp trừu tượng bắt buộc phải là abstract."
    ],
    correctIndex: 2,
    explanation: "`abstract class` có thể có constructor (để lớp con gọi `super()`), có thể chứa phương thức thường và thuộc tính, nhưng không thể `new` trực tiếp."
  },
  {
    id: "dc17",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Phát biểu nào ĐÚNG về giao diện (`interface`) trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Interface có thể khởi tạo trực tiếp bằng từ khóa new Interface().",
      "Các thuộc tính trong interface mặc định là `public static final`, và một lớp có thể `implements` nhiều interface.",
      "Interface có constructor để khởi tạo thuộc tính instance.",
      "Một lớp dùng từ khóa `extends` để cài đặt một interface."
    ],
    correctIndex: 1,
    explanation: "Thuộc tính trong `interface` mặc định là hằng số `public static final`. Một lớp có thể `implements` nhiều `interface` cùng lúc."
  },
  {
    id: "dc18",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Đặc điểm nào sau đây ĐÚNG về phương thức xây dựng (Constructor) trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Có tên trùng với tên lớp, không có kiểu trả về (kể cả void) và tự động được gọi khi khởi tạo đối tượng bằng new.",
      "Bắt buộc phải khai báo kiểu trả về là void.",
      "Mỗi lớp chỉ được phép có duy nhất một constructor.",
      "Constructor được lớp con tự động kế thừa như phương thức thường."
    ],
    correctIndex: 0,
    explanation: "Constructor trùng tên lớp, không có kiểu trả về, có thể nạp chồng nhiều constructor và không được kế thừa (lớp con chỉ gọi lại thông qua `super(...)`)."
  },
  {
    id: "dc19",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Từ khóa `this` trong Java dùng để làm gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Tham chiếu đến lớp cha trực tiếp.",
      "Tham chiếu đến chính đối tượng hiện tại đang gọi phương thức hoặc constructor.",
      "Khai báo một biến dùng chung cho toàn bộ lớp.",
      "Ngăn không cho ghi đè phương thức."
    ],
    correctIndex: 1,
    explanation: "`this` trỏ đến thể hiện (instance) hiện tại, thường dùng để phân biệt thuộc tính với tham số trùng tên (`this.ten = ten`) hoặc gọi constructor khác trong cùng lớp (`this(...)`)."
  },
  {
    id: "dc20",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Thuộc tính tĩnh (`static`) của một lớp có đặc điểm gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Mỗi đối tượng tạo ra sẽ có một bản sao riêng của thuộc tính này.",
      "Chỉ tồn tại bên trong một phương thức cục bộ.",
      "Thuộc về lớp và được dùng chung một ô nhớ cho tất cả các đối tượng của lớp đó.",
      "Không thể thay đổi giá trị sau khi khởi tạo."
    ],
    correctIndex: 2,
    explanation: "Biến `static` thuộc về lớp (class variable), dùng chung giữa mọi đối tượng. Muốn không thay đổi giá trị thì phải thêm từ khóa `final`."
  },
  {
    id: "dc21",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Phát biểu nào ĐÚNG về phương thức tĩnh (`static method`) trong Java?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Có thể sử dụng từ khóa `this` và truy cập trực tiếp biến instance.",
      "Có thể gọi trực tiếp thông qua tên lớp (`TenLop.tenHam()`) mà không cần tạo đối tượng, và chỉ truy cập trực tiếp được các thành phần `static`.",
      "Bắt buộc phải tạo đối tượng bằng `new` mới gọi được.",
      "Có thể bị ghi đè (override) bằng cơ chế đa hình động."
    ],
    correctIndex: 1,
    explanation: "Hàm `static` gọi qua tên lớp mà không cần đối tượng, do đó không có `this` và không thể truy cập trực tiếp thuộc tính/hàm non-static."
  },
  {
    id: "dc22",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Java giải quyết vấn đề đa thừa kế (Multiple Inheritance) bằng cách nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Cho phép viết `class C extends A, B`.",
      "Không có bất kỳ cơ chế nào hỗ trợ.",
      "Không cho phép đa thừa kế lớp (`extends`), nhưng cho phép một lớp triển khai (`implements`) nhiều `interface`.",
      "Chỉ cho phép đa thừa kế nếu các lớp đều là `final`."
    ],
    correctIndex: 2,
    explanation: "Java tránh xung đột kim cương (Diamond Problem) của đa thừa kế lớp bằng cách chỉ cho đơn kế thừa lớp và đa triển khai `interface`."
  },
  {
    id: "dc23",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Từ khóa `super` trong lớp con dùng để làm gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Gọi constructor của lớp cha (`super(...)`) hoặc truy cập phương thức/thuộc tính không phải private của lớp cha (`super.tenThanhPhan`).",
      "Tạo một đối tượng mới của lớp hiện tại.",
      "Khai báo hằng số toàn cục.",
      "Ép kiểu từ lớp cha xuống lớp con."
    ],
    correctIndex: 0,
    explanation: "`super(...)` dùng gọi constructor lớp cha (phải ở dòng đầu tiên của constructor lớp con); `super.tenPhuongThuc()` gọi bản cài đặt ở lớp cha."
  },
  {
    id: "dc24",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Để lớp `A` kế thừa lớp `B` và triển khai giao diện `I`, cú pháp nào sau đây ĐÚNG?",
    codeSnippet: null,
    contextId: null,
    options: [
      "class A implements B extends I",
      "class A extends B implements I",
      "class A extends B, I",
      "class A inherits B implements I"
    ],
    correctIndex: 1,
    explanation: "Cú pháp chuẩn Java: `class TenLopCon extends TenLopCha implements Interface1, Interface2` (`extends` luôn đứng trước `implements`)."
  },
  {
    id: "dc25",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Trong thiết kế OOP, quan hệ `is-a` và quan hệ `has-a` tương ứng với cơ chế nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "`is-a` là Kế thừa (Inheritance); `has-a` là Kết tập/Hợp thành (Aggregation/Composition).",
      "`is-a` là Kết tập; `has-a` là Kế thừa.",
      "Cả hai đều là tính Đa hình.",
      "Cả hai đều là tính Bao gói."
    ],
    correctIndex: 0,
    explanation: "Ví dụ: `LTVJava` là một (`is-a`) `LapTrinhVien` -> kế thừa; `CongTyWeb` có (`has-a`) danh sách `LapTrinhVien` -> kết tập."
  },
  {
    id: "dc26",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Tính Đa hình lúc chạy (Runtime Polymorphism) trong Java thể hiện rõ nhất ở trường hợp nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Nạp chồng nhiều hàm cùng tên trong cùng một lớp.",
      "Khai báo nhiều biến cùng kiểu int.",
      "Biến tham chiếu kiểu lớp cha trỏ đến đối tượng lớp con và gọi phương thức bị ghi đè -> thực thi phiên bản của lớp con thực tế.",
      "Khai báo thuộc tính là private."
    ],
    correctIndex: 2,
    explanation: "Đa hình động (Dynamic Binding) quyết định phương thức ghi đè nào sẽ chạy dựa vào kiểu đối tượng thực tế lúc thực thi (runtime), không phải kiểu khai báo của biến tham chiếu."
  },
  {
    id: "dc27",
    deck: "decuong",
    topic: "Phạm vi truy cập",
    question: "Thứ tự các phạm vi truy cập (Access Modifiers) trong Java từ HẸP NHẤT đến RỘNG NHẤT là gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "private → default (không ghi) → protected → public",
      "default → private → protected → public",
      "private → protected → default → public",
      "public → protected → default → private"
    ],
    correctIndex: 0,
    explanation: "`private` (chỉ trong lớp) < `default` (cùng package) < `protected` (cùng package + lớp con khác package) < `public` (mọi nơi)."
  },
  {
    id: "dc28",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Sao chép cạn (Shallow Copy) một đối tượng có thuộc tính tham chiếu (như mảng hoặc đối tượng khác) có đặc điểm gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Không tạo ra đối tượng mới nào cả.",
      "Tạo đối tượng mới nhưng các thuộc tính tham chiếu vẫn trỏ chung vùng nhớ với đối tượng gốc.",
      "Tạo mới hoàn toàn mọi đối tượng con bên trong.",
      "Luôn gây lỗi biên dịch trong Java."
    ],
    correctIndex: 1,
    explanation: "Trong Shallow Copy, sửa nội dung mảng/đối tượng thành phần ở bản sao sẽ làm thay đổi cả đối tượng gốc vì chúng dùng chung địa chỉ tham chiếu."
  },
  {
    id: "dc29",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Sao chép sâu (Deep Copy) khắc phục nhược điểm của Sao chép cạn bằng cách nào?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Chỉ dùng toán tử gán `b = a;`.",
      "Khai báo tất cả thuộc tính là `static`.",
      "Cấp phát vùng nhớ mới (`new`) cho cả các thuộc tính tham chiếu/mảng và sao chép từng phần tử để bản sao độc lập hoàn toàn với bản gốc.",
      "Xóa đối tượng gốc sau khi sao chép."
    ],
    correctIndex: 2,
    explanation: "Deep Copy tạo bản sao độc lập hoàn toàn trên Heap cho cả đối tượng chính lẫn mọi đối tượng/mảng thành phần."
  },
  {
    id: "dc30",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Phép gán tham chiếu `LapTrinhVien b = a;` thực hiện điều gì?",
    codeSnippet: null,
    contextId: null,
    options: [
      "Sao chép địa chỉ vùng nhớ: `a` và `b` cùng trỏ đến duy nhất một đối tượng trên Heap.",
      "Tạo ra một đối tượng `LapTrinhVien` mới độc lập hoàn toàn với `a`.",
      "Tự động gọi Copy Constructor của `LapTrinhVien`.",
      "Chỉ sao chép các thuộc tính `public`."
    ],
    correctIndex: 0,
    explanation: "Gán tham chiếu `b = a` không gọi `new` và không tạo đối tượng mới; mọi thay đổi qua `b` đều tác động trực tiếp lên `a` và `a == b` là `true`."
  },

  // ==================== CÂU 31-43: LAPTRINHVIEN, LTVJAVA, LTVPYTHON ====================
  {
    id: "dc31",
    deck: "decuong",
    topic: "Phạm vi truy cập",
    question: "Xét lớp `LapTrinhVien` trong `package goi1`. Từ một lớp `Test` thuộc `package goi2` (khác package, không kế thừa), câu lệnh nào sau đây BIÊN DỊCH THÀNH CÔNG?",
    codeSnippet: `LapTrinhVien x = new LapTrinhVien("092123", "An", 3.0, "Java");`,
    contextId: "ctx_ltv",
    options: [
      "System.out.println(x.cccd);",
      "System.out.println(x.hoTen);",
      "System.out.println(x.heSoLuong);",
      "System.out.println(x.ngonNgu);"
    ],
    correctIndex: 3,
    explanation: "`ngonNgu` có phạm vi `public` nên truy cập được ở khác package. `cccd` là `private`, `hoTen` là `protected` (không kế thừa nên không truy cập được ở khác package), `heSoLuong` là `default` (chỉ cùng `goi1`)."
  },
  {
    id: "dc32",
    deck: "decuong",
    topic: "Lý thuyết & Cú pháp",
    question: "Điều gì xảy ra khi biên dịch đoạn lệnh sau với đối tượng `LapTrinhVien x`?",
    codeSnippet: `LapTrinhVien x = new LapTrinhVien("092123", "An", 3.0, "Java");\nSystem.out.println("Thong tin: " + x.in());`,
    contextId: "ctx_ltv",
    options: [
      "In ra thông tin lập trình viên bình thường.",
      "In ra `Thong tin: null`.",
      "Lỗi biên dịch vì phương thức `in()` có kiểu trả về `void`, không thể dùng trong biểu thức nối chuỗi / `println`.",
      "Lỗi lúc chạy (NullPointerException)."
    ],
    correctIndex: 2,
    explanation: "Phương thức `in()` trả về `void` (không có giá trị trả về) nên không thể nối chuỗi hoặc đặt trong `System.out.println(...)`. Phải gọi riêng `x.in();`."
  },
  {
    id: "dc33",
    deck: "decuong",
    topic: "Phạm vi truy cập",
    question: "Bên trong một lớp khác nhưng CÙNG `package goi1` (ví dụ `CongTyWeb`), thuộc tính nào của `LapTrinhVien` KHÔNG thể truy cập trực tiếp?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: ["hoTen", "heSoLuong", "ngonNgu", "cccd"],
    correctIndex: 3,
    explanation: "`cccd` là `private` nên chỉ truy cập được bên trong chính lớp `LapTrinhVien` (các lớp khác kể cả cùng package phải dùng `getCCCD()`). `hoTen` (`protected`), `heSoLuong` (`default`), `ngonNgu` (`public`) đều truy cập được trong cùng `goi1`."
  },
  {
    id: "dc34",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Nếu viết lại Constructor sao chép của `LapTrinhVien` như sau thì cách nào BỊ LỖI BIÊN DỊCH?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "public LapTrinhVien(LapTrinhVien ltv) { this(ltv.cccd, ltv.hoTen, ltv.heSoLuong, ltv.ngonNgu); }",
      "public LapTrinhVien(LapTrinhVien ltv) { this = ltv; }",
      "public LapTrinhVien(LapTrinhVien ltv) { cccd = ltv.cccd; hoTen = ltv.hoTen; heSoLuong = ltv.heSoLuong; ngonNgu = ltv.ngonNgu; }",
      "Cả A và C đều đúng."
    ],
    correctIndex: 1,
    explanation: "`this = ltv;` là lỗi biên dịch kinh điển trong Java vì `this` là tham chiếu hằng (không thể gán giá trị mới cho `this`)."
  },
  {
    id: "dc35",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Câu lệnh `double luong = LapTrinhVien.tinhLuong();` bị lỗi gì?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "Không có lỗi, trả về 0.0.",
      "Lỗi biên dịch vì `tinhLuong()` là phương thức non-static, không thể gọi thông qua tên lớp.",
      "Lỗi lúc chạy vì chưa gọi hàm `nhap()`.",
      "Lỗi biên dịch vì `tinhLuong()` là `private`."
    ],
    correctIndex: 1,
    explanation: "`tinhLuong()` là phương thức thể hiện (instance method, không có `static`), bắt buộc phải gọi thông qua một đối tượng cụ thể."
  },
  {
    id: "dc36",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Trong constructor của lớp con `LTVJava`, nếu đổi thứ tự thành `this.soNamKN = kn; super(cccd, hoTen, hsl, \"Java\");` thì điều gì xảy ra?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "Biên dịch và chạy bình thường.",
      "Lỗi biên dịch vì lời gọi `super(...)` bắt buộc phải nằm ở dòng lệnh đầu tiên trong constructor lớp con.",
      "Biên dịch thành công nhưng `soNamKN` bị gán về 0.",
      "Lỗi lúc chạy (RuntimeException)."
    ],
    correctIndex: 1,
    explanation: "Quy tắc bắt buộc của Java: `super(...)` (hoặc `this(...)`) phải là câu lệnh ĐẦU TIÊN trong thân constructor."
  },
  {
    id: "dc37",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Trong `LTVJava`, câu lệnh `super.tinhLuong()` bên trong phương thức `tinhLuong()` có tác dụng gì?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "Gọi đệ quy vô hạn chính hàm `tinhLuong()` của `LTVJava`.",
      "Gọi phiên bản `tinhLuong()` của lớp cha `LapTrinhVien` để lấy lương cơ bản rồi cộng thêm phụ cấp kinh nghiệm.",
      "Tạo đối tượng `LapTrinhVien` mới.",
      "Gây lỗi biên dịch vì trùng tên phương thức."
    ],
    correctIndex: 1,
    explanation: "`super.tinhLuong()` gọi rõ ràng phương thức của lớp cha `LapTrinhVien`, tránh đệ quy vô hạn khi lớp con đã override phương thức đó."
  },
  {
    id: "dc38",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Một đối tượng thuộc lớp `LTVJava` có tổng cộng bao nhiêu thuộc tính (kể cả kế thừa từ `LapTrinhVien`)?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: ["2 thuộc tính", "4 thuộc tính", "6 thuộc tính", "5 thuộc tính"],
    correctIndex: 2,
    explanation: "`LTVJava` kế thừa 4 thuộc tính của `LapTrinhVien` (`cccd`, `hoTen`, `heSoLuong`, `ngonNgu`) và có thêm 2 thuộc tính riêng (`chuyenNganh`, `soNamKN`) -> tổng cộng 6 thuộc tính (dù `cccd` là `private` vẫn tồn tại trong vùng nhớ của đối tượng `LTVJava`)."
  },
  {
    id: "dc39",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Kết quả in ra của đoạn mã sau là gì?",
    codeSnippet: `LapTrinhVien x = new LTVJava("001", "Binh", 2.0, "Backend", 3);\nSystem.out.println(x.tinhLuong());`,
    contextId: "ctx_ltv",
    options: [
      "4000000.0",
      "7000000.0",
      "3000000.0",
      "Lỗi biên dịch vì không gán được `LTVJava` cho biến kiểu `LapTrinhVien`"
    ],
    correctIndex: 1,
    explanation: "Nhờ đa hình động, `x.tinhLuong()` gọi bản ghi đè ở `LTVJava`: `2.0 * 2000000 + 3 * 1000000 = 7000000.0`."
  },
  {
    id: "dc40",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Điều gì xảy ra khi biên dịch và chạy đoạn mã sau?",
    codeSnippet: `LapTrinhVien x = new LapTrinhVien("001", "An", 2.5, "C++");\nLTVJava j = (LTVJava) x;\nj.vietSpringBoot();`,
    contextId: "ctx_ltv",
    options: [
      "Lỗi biên dịch ở dòng ép kiểu `(LTVJava) x`.",
      "In ra `An dang code Spring Boot.`.",
      "Biên dịch thành công nhưng khi chạy ném ngoại lệ `ClassCastException`.",
      "Biên dịch thành công nhưng ném `NullPointerException`."
    ],
    correctIndex: 2,
    explanation: "Downcasting từ lớp cha xuống lớp con hợp lệ lúc biên dịch, nhưng lúc chạy đối tượng thực tế là `LapTrinhVien` thuần (không phải `LTVJava`) -> ném `ClassCastException`."
  },
  {
    id: "dc41",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Trong lớp `LTVPython`, nếu viết câu lệnh `LTVPython.chuyenNganh = \"Web\";` thì điều gì xảy ra?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "Đổi giá trị `chuyenNganh` cho mọi `LTVPython` thành `\"Web\"`.",
      "Lỗi biên dịch vì `chuyenNganh` được khai báo với từ khóa `final` (hằng số không thể gán lại).",
      "Lỗi lúc chạy (RuntimeException).",
      "Chỉ đổi giá trị của đối tượng đầu tiên."
    ],
    correctIndex: 1,
    explanation: "`public final static String chuyenNganh` là hằng số của lớp, không thể gán lại giá trị mới sau khi đã khởi tạo."
  },
  {
    id: "dc42",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Giả sử ban đầu `LTVPython.soLuong == 0`. Sau khi chạy đoạn mã sau, giá trị in ra là bao nhiêu?",
    codeSnippet: `LTVPython p1 = new LTVPython("01", "An", 2.5);\nLTVPython p2 = p1;\nLTVPython p3 = new LTVPython(p1);\nSystem.out.println(LTVPython.soLuong);`,
    contextId: "ctx_ltv",
    options: ["1", "2", "3", "0"],
    correctIndex: 1,
    explanation: "`new LTVPython(...)` tăng `soLuong` lên 1; `p2 = p1` chỉ gán tham chiếu (không gọi constructor -> vẫn là 1); `new LTVPython(p1)` gọi copy constructor tăng lên 2."
  },
  {
    id: "dc43",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Cách truy cập biến tĩnh `soLuong` của `LTVPython` nào sau đây là chuẩn xác nhất theo quy ước Java?",
    codeSnippet: null,
    contextId: "ctx_ltv",
    options: [
      "LTVPython.soLuong",
      "new LTVPython().soLuong",
      "LapTrinhVien.soLuong",
      "this.LTVPython.soLuong"
    ],
    correctIndex: 0,
    explanation: "Thành phần `static` nên được truy cập trực tiếp qua tên lớp định nghĩa nó: `LTVPython.soLuong`. Lớp cha `LapTrinhVien` không có biến `soLuong`."
  },

  // ==================== CÂU 44-50: CONGTYWEB ====================
  {
    id: "dc44",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Quan hệ giữa lớp `CongTyWeb` và lớp `LapTrinhVien` trong đoạn code ngữ cảnh là quan hệ gì?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "Quan hệ kế thừa (is-a)",
      "Quan hệ kết tập / hợp thành (has-a)",
      "Quan hệ triển khai giao diện (implements)",
      "Không có quan hệ nào"
    ],
    correctIndex: 1,
    explanation: "`CongTyWeb` chứa thuộc tính `LapTrinhVien[] ltv` -> một công ty web CÓ (`has-a`) danh sách lập trình viên."
  },
  {
    id: "dc45",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Sau khi thực hiện câu lệnh `this.ltv = new LapTrinhVien[5];` trong constructor `CongTyWeb`, trạng thái của mảng `ltv` là gì?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "Đã tạo sẵn 5 đối tượng `LapTrinhVien` bằng constructor mặc định.",
      "Mới chỉ tạo mảng chứa 5 biến tham chiếu có giá trị mặc định là `null`, chưa có đối tượng `LapTrinhVien` nào được tạo.",
      "Mảng có kích thước bằng 0.",
      "Gây lỗi biên dịch vì chưa truyền tham số cho `LapTrinhVien`."
    ],
    correctIndex: 1,
    explanation: "Trong Java, `new TenLop[n]` chỉ cấp phát mảng `n` tham chiếu `null`. Muốn có đối tượng phải dùng `new` cho từng phần tử `ltv[i]`."
  },
  {
    id: "dc46",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Nếu trong hàm `in()` của `CongTyWeb` ta viết vòng lặp `for (int i = 0; i <= soLuong; i++) ltv[i].in();` khi mảng đã đầy (`soLuong == ltv.length`), lỗi gì sẽ xảy ra?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "Chạy bình thường.",
      "Lỗi biên dịch.",
      "Ném ngoại lệ `ArrayIndexOutOfBoundsException` khi `i == soLuong`.",
      "In lặp lại phần tử cuối cùng 2 lần."
    ],
    correctIndex: 2,
    explanation: "Chỉ số hợp lệ của mảng là `0 .. ltv.length - 1`. Khi `i == ltv.length`, truy cập `ltv[i]` vượt quá biên mảng gây `ArrayIndexOutOfBoundsException`."
  },
  {
    id: "dc47",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Nếu khởi tạo `CongTyWeb ct = new CongTyWeb(\"ABC\", 5);`, chỉ gọi `ct.themLTV(new LapTrinhVien());` 1 lần, rồi duyệt `for (int i = 0; i < ltv.length; i++) ltv[i].in();`, lỗi gì xảy ra?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "In 1 lập trình viên rồi kết thúc bình thường.",
      "Ném ngoại lệ `NullPointerException` tại `i = 1` vì `ltv[1]` đang là `null`.",
      "Ném ngoại lệ `ArrayIndexOutOfBoundsException`.",
      "In ra 5 dòng rỗng."
    ],
    correctIndex: 1,
    explanation: "Mảng có 5 ô nhưng chỉ `ltv[0]` có đối tượng, các ô `ltv[1]..ltv[4]` đều là `null`. Gọi `ltv[1].in()` sẽ ném `NullPointerException`."
  },
  {
    id: "dc48",
    deck: "decuong",
    topic: "Constructor & Copy",
    question: "Nhược điểm của Constructor sao chép `public CongTyWeb(CongTyWeb c)` trong đoạn code ngữ cảnh là gì?",
    codeSnippet: `public CongTyWeb(CongTyWeb c) {\n    this.tenCT = c.tenCT;\n    this.soLuong = c.soLuong;\n    this.ltv = c.ltv;\n}`,
    contextId: "ctx_congtyweb",
    options: [
      "Lỗi biên dịch vì không truy cập được `c.ltv`.",
      "Đây là sao chép cạn (Shallow Copy): hai công ty dùng chung cùng một mảng `ltv`, thay đổi danh sách ở đối tượng này có thể ảnh hưởng đối tượng kia.",
      "Không có nhược điểm nào, đây là Deep Copy chuẩn.",
      "Thiếu từ khóa `super(c)`."
    ],
    correctIndex: 1,
    explanation: "`this.ltv = c.ltv;` chỉ sao chép tham chiếu mảng. Muốn Deep Copy phải cấp phát `new LapTrinhVien[c.ltv.length]` và sao chép từng đối tượng lập trình viên bên trong."
  },
  {
    id: "dc49",
    deck: "decuong",
    topic: "Mảng & Static",
    question: "Câu lệnh `ltv = Arrays.copyOf(ltv, ltv.length + 1);` trong `themLTV` có tác dụng gì?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "Xóa phần tử cuối cùng của mảng `ltv`.",
      "Tạo mảng mới có kích thước lớn hơn 1 phần tử, sao chép toàn bộ tham chiếu cũ sang mảng mới rồi gán lại cho `ltv` để tránh tràn mảng.",
      "Sắp xếp mảng `ltv` tăng dần theo lương.",
      "Sao chép sâu toàn bộ đối tượng `LapTrinhVien` trong mảng."
    ],
    correctIndex: 1,
    explanation: "Mảng Java có kích thước cố định; `Arrays.copyOf(ltv, ltv.length + 1)` giúp cấp phát mảng mới dài hơn 1 ô và giữ nguyên các phần tử cũ."
  },
  {
    id: "dc50",
    deck: "decuong",
    topic: "Kế thừa & Đa hình",
    question: "Giả sử `CongTyWeb` thêm cả đối tượng `LTVJava` và `LTVPython` vào mảng `LapTrinhVien[] ltv`. Khi gọi `ct.in()`, câu lệnh `ltv[i].in()` sẽ thực thi như thế nào?",
    codeSnippet: null,
    contextId: "ctx_congtyweb",
    options: [
      "Luôn chỉ gọi `LapTrinhVien.in()` cho tất cả phần tử.",
      "Gây lỗi `ClassCastException` vì mảng chứa 2 kiểu khác nhau.",
      "Tự động gọi đúng phương thức `in()` tương ứng với kiểu đối tượng thực tế (`LTVJava` gọi bản ghi đè, `LTVPython` gọi bản kế thừa từ `LapTrinhVien`) nhờ cơ chế đa hình.",
      "Lỗi biên dịch vì `LapTrinhVien[]` không thể chứa `LTVJava`."
    ],
    correctIndex: 2,
    explanation: "Mảng kiểu lớp cha `LapTrinhVien[]` chứa được mọi đối tượng lớp con (Upcasting). Khi gọi `ltv[i].in()`, Java liên kết động (Dynamic Binding) để chạy đúng hàm `in()` của đối tượng thực tế."
  }
];
