// Nhóm 1: 15 câu hỏi Lý thuyết & Cú pháp Java (chuẩn CT176)
window.OOP_THEORY_QUESTIONS = [
  {
    id: "q1",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Kết quả in ra màn hình của đoạn mã Java sau là gì?",
    codeSnippet: `int a = 7;\nint b = 2;\ndouble kq1 = a / b;\ndouble kq2 = (double) a / b;\nSystem.out.println(kq1 + " - " + kq2);`,
    options: [
      "3.5 - 3.5",
      "3.0 - 3.5",
      "3 - 3.5",
      "Lỗi biên dịch vì gán int cho double"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng vì: Phép chia `a / b` thực hiện giữa 2 số nguyên `int` nên kết quả là chia lấy phần nguyên `3`, sau đó tự động ép kiểu mở rộng (widening) sang `double` thành `3.0`. Ở `kq2`, `(double) a` ép `a` thành `7.0` trước khi chia nên `7.0 / 2 = 3.5`.\n• A sai vì `a / b` là phép chia nguyên, không ra `3.5`.\n• C sai vì `kq1` có kiểu `double` nên khi in ra sẽ là `3.0`, không phải `3`.\n• D sai vì Java cho phép ép kiểu ngầm định từ `int` sang `double`."
  },
  {
    id: "q2",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Trong Java, phát biểu nào sau đây ĐÚNG về giá trị mặc định của biến?",
    codeSnippet: `class Demo {\n    int x;\n    String s;\n    void test() {\n        int y;\n        System.out.println(x + " " + s);\n    }\n}`,
    options: [
      "Thuộc tính x có giá trị mặc định là 0, s là null; biến cục bộ y cũng có giá trị mặc định là 0.",
      "Thuộc tính x có giá trị mặc định là 0, s là null; biến cục bộ y không có giá trị mặc định và sẽ báo lỗi biên dịch nếu sử dụng trước khi khởi tạo.",
      "Cả x, s và y đều có giá trị mặc định là null.",
      "Đoạn code trên bị lỗi biên dịch ngay tại dòng `int y;` vì chưa khởi tạo giá trị."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Các thuộc tính (biến instance/static) của lớp tự động nhận giá trị mặc định (`0` cho số nguyên, `0.0` cho số thực, `false` cho boolean, `null` cho tham chiếu). Ngược lại, biến cục bộ (local variable) trong phương thức KHÔNG có giá trị mặc định — chỉ lỗi biên dịch khi bạn ĐỌC giá trị của nó mà chưa gán.\n• A sai vì biến cục bộ không tự nhận giá trị 0.\n• C sai vì `int` là kiểu nguyên thủy, không thể có giá trị `null`.\n• D sai vì khai báo `int y;` mà chưa dùng đến không gây lỗi biên dịch."
  },
  {
    id: "q3",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Cách khai báo và khởi tạo mảng 1 chiều nào sau đây là HỢP LỆ trong Java?",
    codeSnippet: null,
    options: [
      "int a[5] = new int[5];",
      "int[] a = new int[5];",
      "int[] a = new int[];",
      "int[] a = new int[3]{1, 2, 3};"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Trong Java, kích thước mảng chỉ được đặt ở vế phải trong biểu thức `new int[5]`.\n• A sai vì Java không cho phép ghi kích thước mảng bên vế trái khai báo (`int a[5]` là cú pháp C/C++).\n• C sai vì thiếu kích thước mảng hoặc danh sách phần tử khởi tạo.\n• D sai vì khi đã cung cấp danh sách phần tử `{1, 2, 3}` thì không được ghi kích thước `[3]` (phải viết `new int[]{1, 2, 3}`)."
  },
  {
    id: "q4",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Kết quả in ra của chương trình sau là gì khi truyền kiểu nguyên thủy và đối tượng vào phương thức?",
    codeSnippet: `class Box { int val; Box(int v) { val = v; } }\n\npublic class Test {\n    static void change(int a, Box b1, Box b2) {\n        a = 99;\n        b1.val = 99;\n        b2 = new Box(99);\n    }\n    public static void main(String[] args) {\n        int x = 10;\n        Box box1 = new Box(10);\n        Box box2 = new Box(10);\n        change(x, box1, box2);\n        System.out.println(x + " " + box1.val + " " + box2.val);\n    }\n}`,
    options: [
      "99 99 99",
      "10 99 99",
      "10 99 10",
      "10 10 10"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Java LUÔN truyền tham trị (pass-by-value).\n• `x` (kiểu nguyên thủy) truyền bản sao giá trị `10` nên `a = 99` không ảnh hưởng `x` (`x = 10`).\n• `box1` truyền bản sao địa chỉ vùng nhớ -> `b1.val = 99` sửa trực tiếp thuộc tính trên đối tượng gốc (`box1.val = 99`).\n• `box2` truyền bản sao địa chỉ -> `b2 = new Box(99)` chỉ làm biến cục bộ `b2` trỏ sang đối tượng mới, KHÔNG đổi địa chỉ mà `box2` đang trỏ (`box2.val = 10`).\n• A, B, D đều nhầm lẫn giữa thay đổi nội dung đối tượng và gán lại biến tham chiếu."
  },
  {
    id: "q5",
    topic: "Mảng & Static",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Đoạn mã sau đây có lỗi ở dòng nào?",
    codeSnippet: `class Counter {\n    static int count = 0;      // Dòng 1\n    int id = 1;                // Dòng 2\n    static void show() {\n        System.out.println(count); // Dòng 3\n        System.out.println(id);    // Dòng 4\n    }\n}`,
    options: [
      "Không có lỗi, in ra 0 và 1",
      "Lỗi biên dịch ở Dòng 3 vì không dùng tên lớp Counter.count",
      "Lỗi biên dịch ở Dòng 4 vì phương thức static không thể truy cập trực tiếp biến non-static",
      "Lỗi biên dịch ở Dòng 1 vì biến static không được gán giá trị khi khai báo"
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Phương thức `static` thuộc về lớp, có thể chạy mà không cần bất kỳ đối tượng nào được tạo ra, do đó nó KHÔNG thể truy cập trực tiếp thuộc tính/phương thức non-static (`id`) hay từ khóa `this`.\n• A sai vì Dòng 4 chắc chắn báo lỗi `non-static variable id cannot be referenced from a static context`.\n• B sai vì trong cùng lớp `Counter`, có thể gọi trực tiếp `count`.\n• D sai vì biến `static` hoàn toàn có thể khởi tạo giá trị ngay lúc khai báo."
  },
  {
    id: "q6",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Phát biểu nào sau đây SAI về từ khóa `final` trong Java?",
    codeSnippet: null,
    options: [
      "Một lớp khai báo `final` không thể có lớp con kế thừa nó.",
      "Một phương thức khai báo `final` không thể bị ghi đè (override) ở lớp con.",
      "Một biến tham chiếu `final` (ví dụ `final SinhVien sv = new SinhVien();`) không thể thay đổi giá trị các thuộc tính bên trong đối tượng `sv`.",
      "Một biến nguyên thủy `final` chỉ có thể được gán giá trị đúng một lần."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C là phát biểu SAI (nên là đáp án cần chọn): Với biến tham chiếu `final`, bạn chỉ không thể gán lại biến đó trỏ sang đối tượng khác (`sv = new SinhVien()` sẽ lỗi), nhưng VẪN có thể thay đổi trạng thái/thuộc tính bên trong đối tượng (ví dụ `sv.setTen(\"An\")`).\n• A, B, D đều là các tính chất chính xác của từ khóa `final` trong Java."
  },
  {
    id: "q7",
    topic: "Constructor & Copy",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Quy tắc nào sau đây ĐÚNG khi sử dụng `this(...)` và `super(...)` trong một constructor?",
    codeSnippet: null,
    options: [
      "Có thể gọi cả `super()` và `this()` trong cùng một constructor miễn là đặt ở 2 dòng đầu tiên.",
      "Nếu sử dụng `this(...)` hoặc `super(...)`, lời gọi đó bắt buộc phải nằm ở dòng lệnh đầu tiên của constructor, và không thể gọi cả hai trong cùng một constructor.",
      "Có thể đặt `super(...)` ở bất kỳ vị trí nào trong thân constructor.",
      "Nếu không viết `super()`, trình biên dịch sẽ báo lỗi biên dịch trong mọi trường hợp."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Trong một constructor, cả `this(...)` và `super(...)` đều yêu cầu phải là câu lệnh ĐẦU TIÊN, vì vậy không thể xuất hiện đồng thời cả hai trong cùng một constructor.\n• A và C sai vì vi phạm quy tắc vị trí dòng đầu tiên.\n• D sai vì nếu không viết `super(...)`, trình biên dịch sẽ tự động chèn `super();` (chỉ lỗi nếu lớp cha không có constructor không tham số)."
  },
  {
    id: "q8",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Trong lập trình hướng đối tượng (OOP), tính Đóng gói (Encapsulation) thường được cài đặt trong Java bằng cách nào?",
    codeSnippet: null,
    options: [
      "Khai báo tất cả thuộc tính là `public` để các lớp khác dễ truy cập và sửa đổi.",
      "Khai báo các thuộc tính là `private` và cung cấp các phương thức `public` (getter/setter) có kiểm soát dữ liệu hợp lệ.",
      "Dùng từ khóa `extends` để lớp con kế thừa toàn bộ thuộc tính của lớp cha.",
      "Khai báo tất cả phương thức là `static` để không cần tạo đối tượng."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Đóng gói (Encapsulation) kết hợp dữ liệu và phương thức xử lý vào một lớp, đồng thời che giấu dữ liệu nội bộ (`private`) và chỉ cho phép tương tác qua giao diện công khai (`public` getter/setter) để bảo vệ tính toàn vẹn dữ liệu.\n• A vi phạm hoàn toàn tính đóng gói.\n• C là tính Kế thừa (Inheritance).\n• D làm mất tính hướng đối tượng của từng thể hiện (instance)."
  },
  {
    id: "q9",
    topic: "Kế thừa & Đa hình",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Điểm khác biệt chính xác giữa `abstract class` và `interface` trong Java là gì?",
    codeSnippet: null,
    options: [
      "Một lớp có thể `extends` nhiều `abstract class`, nhưng chỉ `implements` được một `interface`.",
      "`abstract class` không thể có constructor, còn `interface` thì có constructor.",
      "Một lớp chỉ `extends` tối đa một `abstract class`, nhưng có thể `implements` nhiều `interface`; ngoài ra `abstract class` có thể có constructor và thuộc tính instance thông thường.",
      "`interface` có thể chứa các thuộc tính `private` không phải hằng số để lưu trạng thái đối tượng."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Java đơn kế thừa lớp (`extends` tối đa 1 lớp) nhưng đa triển khai giao diện (`implements` nhiều `interface`). `abstract class` có thể có constructor (được lớp con gọi qua `super()`) và các thuộc tính instance bình thường.\n• A ngược hoàn toàn so với quy tắc của Java.\n• B ngược: `abstract class` CÓ constructor, còn `interface` KHÔNG có constructor.\n• D sai vì thuộc tính trong `interface` mặc định là `public static final` (hằng số)."
  },
  {
    id: "q10",
    topic: "Kế thừa & Đa hình",
    difficulty: "Cơ bản",
    type: "theory",
    contextId: null,
    question: "Phát biểu nào sau đây ĐÚNG về lớp trừu tượng (`abstract class`) trong Java?",
    codeSnippet: `abstract class HinhHoc {\n    abstract double tinhDienTich();\n    void hienThi() {\n        System.out.println("DT = " + tinhDienTich());\n    }\n}`,
    options: [
      "Lớp `HinhHoc` bị lỗi biên dịch vì `abstract class` không được chứa phương thức thường (`hienThi`).",
      "Có thể viết `HinhHoc h = new HinhHoc();` để tạo đối tượng trực tiếp.",
      "Lớp `HinhHoc` hợp lệ; không thể dùng `new HinhHoc()` trực tiếp, nhưng có thể khai báo biến tham chiếu `HinhHoc h = new HinhTron();`.",
      "Mọi lớp con kế thừa `HinhHoc` bắt buộc phải là lớp `abstract`."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: `abstract class` có thể chứa cả phương thức `abstract` lẫn phương thức thường. Ta không thể khởi tạo trực tiếp `new HinhHoc()`, nhưng hoàn toàn có thể dùng `HinhHoc` làm kiểu tham chiếu (upcasting) cho đối tượng lớp con cụ thể.\n• A sai vì `abstract class` được phép có phương thức đã cài đặt thân hàm.\n• B sai vì lớp trừu tượng không thể khởi tạo trực tiếp bằng `new`.\n• D sai vì lớp con cụ thể chỉ cần cài đặt (override) toàn bộ phương thức `abstract` thì không cần khai báo `abstract`."
  },
  {
    id: "q11",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Xét 2 phương thức trong cùng một lớp dưới đây. Điều gì sẽ xảy ra khi biên dịch?",
    codeSnippet: `class TinhToan {\n    int cong(int a, int b) { return a + b; }\n    double cong(int a, int b) { return (double)(a + b); }\n}`,
    options: [
      "Biên dịch thành công vì đây là nạp chồng phương thức (Method Overloading) hợp lệ.",
      "Biên dịch thành công và Java tự chọn hàm dựa theo biến nhận kết quả.",
      "Lỗi biên dịch vì hai phương thức có cùng tên và cùng danh sách tham số (chỉ khác kiểu trả về không đủ để nạp chồng).",
      "Lỗi lúc chạy (Runtime Exception)."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Nạp chồng phương thức (Overloading) yêu cầu các phương thức cùng tên phải KHÁC danh sách tham số (số lượng, kiểu dữ liệu, hoặc thứ tự kiểu tham số). Chỉ khác kiểu dữ liệu trả về sẽ gây lỗi biên dịch `method cong(int,int) is already defined`.\n• A, B, D đều sai vì trình biên dịch không phân biệt overload dựa trên kiểu trả về."
  },
  {
    id: "q12",
    topic: "Kế thừa & Đa hình",
    difficulty: "Nâng cao",
    type: "theory",
    contextId: null,
    question: "Khi ghi đè phương thức (Method Overriding) ở lớp con, quy tắc nào sau đây là ĐÚNG?",
    codeSnippet: `class Cha {\n    protected void xuLy() { }\n}`,
    options: [
      "Lớp con có thể khai báo `private void xuLy()` để bảo mật hơn.",
      "Lớp con có thể khai báo `void xuLy()` (default) để gọn hơn.",
      "Lớp con phải khai báo phạm vi truy cập từ `protected` trở lên (tức là `protected` hoặc `public`).",
      "Lớp con có thể ghi đè phương thức `static` và `private` của lớp cha bằng `@Override`."
    ],
    correctIndex: 2,
    explanation:
      "Đáp án C đúng: Khi ghi đè (override), phạm vi truy cập của phương thức ở lớp con KHÔNG được hẹp hơn lớp cha (`protected` -> được phép giữ `protected` hoặc mở rộng thành `public`).\n• A và B sai vì `private` và `default` đều hẹp hơn `protected` -> gây lỗi biên dịch.\n• D sai vì phương thức `private` không được kế thừa nên không thể override, còn phương thức `static` là method hiding (che khuất), không phải overriding."
  },
  {
    id: "q13",
    topic: "Constructor & Copy",
    difficulty: "Nâng cao",
    type: "theory",
    contextId: null,
    question: "Xét lớp `SinhVien` có thuộc tính `NgaySinh ns;` (một đối tượng khác). Sự khác biệt giữa Gán tham chiếu, Sao chép cạn (Shallow Copy) và Sao chép sâu (Deep Copy) là gì?",
    codeSnippet: `// (1) SinhVien sv2 = sv1;\n// (2) SinhVien sv2 = new SinhVien(); sv2.ns = sv1.ns;\n// (3) SinhVien sv2 = new SinhVien(); sv2.ns = new NgaySinh(sv1.ns);`,
    options: [
      "(1) là Shallow Copy, (2) là Deep Copy, (3) là Gán tham chiếu.",
      "(1) là Gán tham chiếu (chung 1 đối tượng SinhVien); (2) là Shallow Copy (2 đối tượng SinhVien riêng nhưng dùng chung đối tượng NgaySinh); (3) là Deep Copy (độc lập hoàn toàn cả SinhVien lẫn NgaySinh).",
      "(2) và (3) hoàn toàn giống nhau, sửa `sv2.ns` đều không ảnh hưởng `sv1.ns`.",
      "(1) tạo ra một đối tượng SinhVien mới hoàn toàn trong vùng nhớ Heap."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng:\n• (1) `sv2 = sv1`: chỉ sao chép địa chỉ tham chiếu, `sv1` và `sv2` cùng trỏ đến 1 đối tượng duy nhất.\n• (2) Shallow Copy: tạo đối tượng `SinhVien` mới nhưng thuộc tính tham chiếu `ns` vẫn trỏ chung vùng nhớ với `sv1.ns` -> sửa `sv2.ns` sẽ làm thay đổi `sv1.ns`.\n• (3) Deep Copy: dùng `new NgaySinh(sv1.ns)` để tạo bản sao riêng cho cả đối tượng thành phần -> hoàn toàn độc lập.\n• A, C, D đều mô tả sai bản chất vùng nhớ Heap."
  },
  {
    id: "q14",
    topic: "Phạm vi truy cập",
    difficulty: "Nâng cao",
    type: "theory",
    contextId: null,
    question: "Cho lớp `A` nằm trong `package p1` có thuộc tính `protected int x;` và `int y;` (default). Lớp `B` nằm trong `package p2` và `B extends A`. Bên trong một phương thức của lớp `B`, phát biểu nào ĐÚNG?",
    codeSnippet: null,
    options: [
      "Lớp B truy cập được cả `this.x` và `this.y`.",
      "Lớp B truy cập được `this.x`, nhưng KHÔNG truy cập được `this.y`.",
      "Lớp B không truy cập được cả `this.x` lẫn `this.y` vì khác package.",
      "Lớp B chỉ truy cập được `this.y` còn `this.x` bị lỗi biên dịch."
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Phạm vi `protected` cho phép truy cập trong cùng package VÀ từ lớp con ở khác package (thông qua kế thừa `this.x` hoặc biến kiểu lớp con). Trong khi đó, phạm vi `default` (không ghi modifier) CHỈ cho phép truy cập trong cùng package `p1`.\n• A và D sai vì `default` không truy cập được ở khác package.\n• C sai vì `protected` sinh ra chính là để cho lớp con khác package kế thừa và truy cập."
  },
  {
    id: "q15",
    topic: "Lý thuyết & Cú pháp",
    difficulty: "Trung bình",
    type: "theory",
    contextId: null,
    question: "Kết quả in ra của đoạn mã so sánh chuỗi sau là gì?",
    codeSnippet: `String s1 = new String("CT176");\nString s2 = new String("CT176");\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));`,
    options: [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    correctIndex: 1,
    explanation:
      "Đáp án B đúng: Toán tử `==` trên biến tham chiếu so sánh ĐỊA CHỈ vùng nhớ. Vì cả `s1` và `s2` đều được tạo bằng từ khóa `new String(...)`, chúng là 2 đối tượng nằm ở 2 địa chỉ khác nhau trên Heap nên `s1 == s2` trả về `false`. Phương thức `equals()` đã được lớp `String` ghi đè để so sánh NỘI DUNG ký tự nên `s1.equals(s2)` trả về `true`.\n• A, C, D đều nhầm lẫn giữa so sánh địa chỉ (`==`) và so sánh nội dung (`equals`)."
  }
];
