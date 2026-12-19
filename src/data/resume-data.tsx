import type { ResumeData } from "@/lib/types";

export type ResumeLocale = "vi" | "en";

export const RESUME_DATA_EN: ResumeData = {
  name: "Ngoc Truong Dang",
  initials: "NTD",
  location: "Ho Chi Minh City, Vietnam",
  locationLink: "https://maps.app.goo.gl/mVuqZQeXVufVhrEH6",
  about: "Full-stack Developer | Educational Technology & AI",
  summary: (
    <>
      Full-stack developer focused on building practical tools for education. I
      founded Binh Chuan IT Club (BCIC), mentor student teams preparing for the
      Vietnam Science and Engineering Fair (ViSEF), and develop web applications
      for learning, schools, and community projects. I am especially interested
      in applying technology and AI to make learning more engaging and
      accessible.
    </>
  ),
  avatarUrl:
    "https://avatars.githubusercontent.com/u/183300231?s=400&u=990c8e6eb015240a901ebc05903e06d64323f72b&v=4",
  personalWebsiteUrl: "https://ngtruong.co.uk",
  contact: {
    email: "ngtruongmetin@gmail.com",
    tel: "+84 86 591 6475",
    social: [
      { name: "GitHub", url: "https://github.com/ngtruongmetin", icon: "github" },
      {
        name: "Facebook",
        url: "https://www.facebook.com/school.i205",
        icon: "facebook",
      },
    ],
  },
  labels: {
    resume: "Personal profile",
    about: "About",
    experience: "Experience & Leadership",
    education: "Education & Achievements",
    skills: "Skills",
    projects: "Featured Projects",
    commandHint: "Press",
    commandHintEnd: "to open the command menu",
    commandInput: "Type a command or search...",
    noResults: "No results found.",
    actions: "Actions",
    print: "Print",
    links: "Links",
    language: "Language",
    location: "Location",
    githubActivity: "GitHub activity",
    githubChartAlt: "GitHub contribution activity for ngtruongmetin",
    githubProfileFallback: "View contribution activity on GitHub",
  },
  education: [
    {
      school: "Binh Chuan Secondary School",
      degree:
        "Third Prize, Thuan An City Science and Engineering Fair (2023 and 2024); Winner, Youth Informatics Contest, Innovative Products category (D2) (2024).",
      start: "2020",
      end: "2024",
    },
    {
      school: "Nguyen Trai - Binh Duong High School",
      degree:
        "Member of the Ho Chi Minh City team for the 2026 Vietnam Olympiad in Artificial Intelligence (VOAI), a national competition. Third Prize, Ho Chi Minh City Science and Engineering Fair (2025); Third Prize, school-level Science and Engineering Fair (2025); First Prize, school-level Science and Engineering Fair (2026). First Prize, school-level Student Startup Ideas Competition (2027), awarded for the EDP project.",
      start: "2024",
      end: "2027",
    },
  ],
  work: [
    {
      company: "Competition Organizing Committee",
      link: "https://hoaphuongdo.vietgenius.vn",
      badges: ["TypeScript", "React", "Express", "SQLite"],
      title: "Website Developer & Operator",
      start: "2026",
      end: "2026",
      description: (
        <>
          Developed and operated the official website for “Nhat ki Hoa phuong do: Trai nghiem de truong thanh,” launched and
          organized by the Central Committee of the Ho Chi Minh Communist Youth
          Union as part of the 2026 Summer Volunteer Campaign. The platform
          supports participant submissions and competition judging.
        </>
      ),
    },
    {
      company: "Binh Chuan IT Club (BCIC)",
      link: "https://bcic.edu.vn",
      badges: ["C++"],
      title: "Founder & Club President",
      start: "2023",
      end: null,
      description: (
        <>
          Founded BCIC and serve as its club president. Organize programming and
          web development activities, mentor student teams preparing for the
          Vietnam Science and Engineering Fair (ViSEF), and support educational
          technology projects.
        </>
      ),
    },
    {
      company: "Independent Projects",
      link: "https://github.com/ngtruongmetin",
      badges: ["React", "Next.js", "Node.js", "PostgreSQL"],
      title: "Full-stack Developer",
      start: "2022",
      end: null,
      description: (
        <>
          Design and build practical websites and full-stack applications for
          educational and community use, from requirements and implementation
          through deployment and ongoing improvements.
        </>
      ),
    },
    {
      company: "DesDevT",
      link: "",
      badges: [],
      title: "Founder & Technical Lead",
      start: "2022",
      end: "2024",
      description: (
        <>
          Founded a small development initiative and led delivery of custom
          websites and digital tools for schools and small organizations. The
          initiative concluded in 2024.
        </>
      ),
    },
  ],
  skills: [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "C++",
    "Python",
    "Educational Technology",
    "Technical Mentoring",
    "Problem Solving",
  ],
  projects: [
    {
      title: "EduDiscipline Platform (EDP)",
      techStack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
      description:
        "An EdTech platform for managing school discipline, class competitions, duty monitoring, scoring, and student activities.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/edp",
      },
      demoLink: {
        label: "Live demo",
        href: "https://demo.edp.io.vn/",
      },
    },
    {
      title: "Nhat ki Hoa phuong do: Trai nghiem de truong thanh",
      techStack: ["TypeScript", "React", "Express", "SQLite"],
      description:
        "Developed and operated the official website for the 2026 summer volunteer campaign competition, supporting entry submissions and judging.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/twd_hpd",
      },
      demoLink: {
        label: "Demo",
        href: "https://hoaphuongdo.vietgenius.vn/",
      },
    },
    {
      title: "Viviora",
      techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
      description:
        "A social reading platform for middle-school students, with a shared feed, polls, moderation, and role-based access.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/viviora",
      },
    },
    {
      title: "FOCURA",
      techStack: ["React", "TypeScript", "Express", "SQLite"],
      description:
        "A research platform for studying how short-form video affects middle-school students’ attention while reading.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/focura",
      },
    },
    {
      title: "VLab",
      techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
      description:
        "A literature-learning platform in development for middle-school students, combining learning resources, knowledge maps, and a school solutions module.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/vlab",
      },
    },
    {
      title: "LEJAI",
      techStack: ["JavaScript", "PHP", "MySQL"],
      description:
        "An AI-assisted multilingual vocabulary platform for high-school students, developed as a ViSEF 2025–2026 research project.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/lejai",
      },
    },
    {
      title: "Discord Wordle Bot",
      techStack: ["Node.js", "JavaScript"],
      description: "A Discord bot that plays Wordle.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/discord-wordle-bot",
      },
    },
  ],
} as const;

export const RESUME_DATA_VI: ResumeData = {
  name: "Ngoc Truong Dang",
  initials: "NTD",
  location: "Thành phố Hồ Chí Minh, Việt Nam",
  locationLink: "https://maps.app.goo.gl/mVuqZQeXVufVhrEH6",
  about: "Học sinh | Lập trình viên full-stack | Quan tâm đến AI và giáo dục",
  summary: (
    <>
      Tôi là học sinh và lập trình viên full-stack, tập trung xây dựng các công
      cụ số thiết thực cho giáo dục. Tôi sáng lập và phụ trách Câu lạc bộ Tin học
      Bình Chuẩn (BCIC), hướng dẫn các đội học sinh chuẩn bị dự án tham dự Cuộc
      thi Khoa học Kỹ thuật cấp quốc gia dành cho học sinh trung học (ViSEF), đồng
      thời phát triển các ứng dụng web phục vụ học tập, nhà trường và cộng đồng.
      Tôi đặc biệt quan tâm đến việc ứng dụng công nghệ và trí tuệ nhân tạo để
      giúp việc học hấp dẫn và dễ tiếp cận hơn.
    </>
  ),
  avatarUrl: RESUME_DATA_EN.avatarUrl,
  personalWebsiteUrl: RESUME_DATA_EN.personalWebsiteUrl,
  contact: RESUME_DATA_EN.contact,
  labels: {
    resume: "Hồ sơ cá nhân",
    about: "Giới thiệu",
    experience: "Kinh nghiệm & Hoạt động",
    education: "Học vấn & Thành tích",
    skills: "Kỹ năng",
    projects: "Dự án tiêu biểu",
    commandHint: "Nhấn",
    commandHintEnd: "để mở menu lệnh",
    commandInput: "Nhập lệnh hoặc tìm kiếm...",
    noResults: "Không tìm thấy kết quả.",
    actions: "Thao tác",
    print: "In CV",
    links: "Liên kết",
    language: "Ngôn ngữ",
    location: "Địa điểm",
    githubActivity: "Hoạt động trên GitHub",
    githubChartAlt: "Biểu đồ đóng góp GitHub của ngtruongmetin",
    githubProfileFallback: "Xem hoạt động đóng góp trên GitHub",
  },
  education: [
    {
      school: "Trường THCS Bình Chuẩn",
      degree:
        "Giải Ba Cuộc thi Khoa học Kỹ thuật TP. Thuận An (2023, 2024); Giải Nhất Cuộc thi Tin học trẻ, bảng Sản phẩm sáng tạo (D2) (2024).",
      start: "2020",
      end: "2024",
    },
    {
      school: "Trường THPT Nguyễn Trãi - Bình Dương",
      degree:
        "Thành viên đội tuyển Thành phố Hồ Chí Minh tham dự Kỳ thi Olympic Trí tuệ nhân tạo Việt Nam (VOAI) 2026 cấp quốc gia. Giải Ba Cuộc thi Khoa học Kỹ thuật TP. Hồ Chí Minh (2025); Giải Ba Cuộc thi Khoa học Kỹ thuật cấp trường (2025); Giải Nhất Cuộc thi Khoa học Kỹ thuật cấp trường (2026). Giải Nhất cuộc thi “Học sinh với ý tưởng khởi nghiệp” cấp trường năm 2027 với dự án EDP.",
      start: "2024",
      end: "2027",
    },
  ],
  work: [
    {
      company: "Ban Tổ chức cuộc thi",
      link: "https://hoaphuongdo.vietgenius.vn/",
      badges: ["TypeScript", "React", "Express", "SQLite"],
      title: "Phụ trách phát triển & vận hành website",
      start: "2026",
      end: "2026",
      description: (
        <>
          Phụ trách phát triển và vận hành website chính thức của Cuộc thi “Nhật
          ký Hoa phượng đỏ: Trải nghiệm để trưởng thành”, do Trung ương Đoàn
          TNCS Hồ Chí Minh phát động và tổ chức trong khuôn khổ Chiến dịch Thanh
          niên tình nguyện hè năm 2026. Nền tảng hỗ trợ thí sinh gửi bài dự thi
          và ban tổ chức chấm bài.
        </>
      ),
    },
    {
      company: "Câu lạc bộ Tin học Bình Chuẩn (BCIC)",
      link: "https://bcic.edu.vn",
      badges: ["Điều hành câu lạc bộ", "Phát triển web", "Hướng dẫn đội thi", "C++"],
      title: "Nhà sáng lập & Chủ nhiệm CLB",
      start: "2023",
      end: null,
      description: (
        <>
          Sáng lập và điều hành câu lạc bộ tin học dành cho học sinh, tổ chức các
          hoạt động lập trình và phát triển web. Hướng dẫn các đội học sinh chuẩn
          bị dự án tham dự ViSEF và hỗ trợ phát triển các sản phẩm công nghệ giáo
          dục.
        </>
      ),
    },
    {
      company: "Dự án độc lập",
      link: "https://github.com/ngtruongmetin",
      badges: ["React", "Next.js", "Node.js", "PHP", "PostgreSQL"],
      title: "Lập trình viên full-stack",
      start: "2022",
      end: null,
      description: (
        <>
          Thiết kế và phát triển website, ứng dụng full-stack phục vụ giáo dục và
          cộng đồng; tham gia từ khâu tìm hiểu yêu cầu, triển khai đến đưa sản
          phẩm vào sử dụng và cải tiến sau đó.
        </>
      ),
    },
    {
      company: "DesDevT",
      link: "",
      badges: ["Nhà sáng lập", "Phát triển full-stack", "Tư vấn công nghệ"],
      title: "Nhà sáng lập & Phụ trách kỹ thuật",
      start: "2022",
      end: "2024",
      description: (
        <>
          Thành lập một nhóm phát triển nhỏ và phụ trách xây dựng website, công
          cụ số theo yêu cầu cho trường học và tổ chức quy mô nhỏ. Hoạt động kết
          thúc vào năm 2024.
        </>
      ),
    },
  ],
  skills: [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "C++",
    "Python",
    "Công nghệ giáo dục",
    "Hướng dẫn kỹ thuật",
    "Giải quyết vấn đề",
  ],
  projects: [
    {
      title: "Nền tảng quản lý nề nếp học sinh (EDP)",
      techStack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
      description:
        "Nền tảng EdTech hỗ trợ quản lý nề nếp, thi đua lớp, trực ban, chấm điểm và hoạt động học sinh.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/edp",
      },
      demoLink: {
        label: "Trang chính thức",
        href: "https://demo.edp.io.vn/",
      },
    },
    {
      title: "Nhat ki Hoa phuong do: Trai nghiem de truong thanh",
      techStack: ["TypeScript", "React", "Express", "SQLite"],
      description:
        "Phụ trách phát triển và vận hành website chính thức cho cuộc thi thuộc Chiến dịch Thanh niên tình nguyện hè 2026, hỗ trợ thí sinh gửi bài và ban tổ chức chấm bài.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/twd_hpd",
      },
      demoLink: {
        label: "Website cuộc thi",
        href: "https://hoaphuongdo.vietgenius.vn/",
      },
    },
    {
      title: "Viviora",
      techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
      description:
        "Nền tảng đọc sách xã hội dành cho học sinh THCS, tích hợp bảng tin, thăm dò ý kiến, kiểm duyệt nội dung và phân quyền người dùng.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/viviora",
      },
    },
    {
      title: "FOCURA",
      techStack: ["React", "TypeScript", "Node.js", "SQLite"],
      description:
        "Nền tảng nghiên cứu ảnh hưởng của video ngắn đến khả năng tập trung khi đọc của học sinh THCS.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/focura",
      },
    },
    {
      title: "VLab",
      techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
      description:
        "Nền tảng học Ngữ văn THCS đang được phát triển, kết hợp học liệu, sơ đồ neuron tri thức và mô-đun Hộp Giải Pháp Học Đường.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/vlab",
      },
    },
    {
      title: "LEJAI",
      techStack: ["JavaScript", "PHP", "MySQL", "AI", "Lặp lại ngắt quãng"],
      description:
        "Nền tảng học từ vựng đa ngôn ngữ có hỗ trợ AI dành cho học sinh THPT, được phát triển trong khuôn khổ nghiên cứu ViSEF 2025–2026.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/lejai",
      },
    },
    {
      title: "Bot Wordle trên Discord",
      techStack: ["Node.js", "JavaScript"],
      description: "Bot Discord có thể tự chơi trò Wordle.",
      link: {
        label: "GitHub",
        href: "https://github.com/ngtruongmetin/discord-wordle-bot",
      },
    },
  ],
} as const;

export function getResumeData(locale: ResumeLocale): ResumeData {
  return locale === "vi" ? RESUME_DATA_VI : RESUME_DATA_EN;
}

// Keep the English data as the default for existing imports and consumers.
export const RESUME_DATA = RESUME_DATA_EN;
