// ============================================================
// EDIT EVERYTHING ABOUT YOU IN THIS ONE FILE.
// Names, links, projects, skills, timeline — all here.
// ============================================================

export const profile = {
  name: "Worawit Srikaew",
  nickname: "Nut",
  titles: ["Frontend Developer", "UX/UI Designer"],
  university: "Ubon Ratchathani University",
  major: "Information Technology (ICT)",
  focus: "UX/UI & Frontend Development",
  gpa: "3.50",
  target: "UX/UI & Frontend Developer Internship",
  about:
    "มีความสนใจในการออกแบบประสบการณ์การใช้งาน (UX/UI) และการพัฒนาเว็บไซต์ฝั่ง Frontend ควบคู่กัน มุ่งเน้นการออกแบบที่ใช้งานง่าย สวยงาม และนำไปพัฒนาต่อเป็นโค้ดที่สะอาด แสดงผลได้ดีในทุกอุปกรณ์ มีพื้นฐานการออกแบบด้วย Figma และพัฒนาเว็บไซต์ด้วย HTML, CSS, JavaScript และ React รวมถึงสามารถใช้งานเครื่องมือสำหรับการออกแบบและพัฒนาเว็บได้เป็นอย่างดี พร้อมเรียนรู้เทคโนโลยีใหม่ ๆ และพัฒนาทักษะอย่างต่อเนื่อง เพื่อเติบโตในสายงานด้าน UX/UI และ Frontend Development",
  resumeUrl: "/resume.pdf", // put your PDF in /public
  photo: "/images/nut-photo.jpg",
  photoSketch: "/images/nut-sketch.jpg",
  macbookImage: "/images/macbook.jpg",
  macbookClosedImage: "/images/macbook-closed.jpg",
  macbookVideo: "/videos/macbook-open.mp4",
  videoUrl: "", // e.g. a YouTube embed URL or a local /intro.mp4
  contact: {
    email: "Worawit00792@gmail.com",
    facebook: "https://www.facebook.com/worawit.srikaew.2024",
    github: "https://github.com/yourusername",
  },
};

export const skills = [
  { name: "HTML", level: 90, category: "Frontend", icon: "code" },
  { name: "CSS", level: 90, category: "Frontend", icon: "palette" },
  { name: "JavaScript", level: 90, category: "Frontend", icon: "braces" },
  { name: "React", level: 78, category: "Frontend", icon: "atom" },
  { name: "TypeScript", level: 75, category: "Frontend", icon: "file-code" },
  { name: "Tailwind CSS", level: 80, category: "Frontend", icon: "wind" },
  { name: "Python", level: 90, category: "Backend", icon: "terminal" },
  { name: "Django", level: 75, category: "Backend", icon: "server" },
  { name: "MySQL", level: 72, category: "Database", icon: "database" },
  { name: "Git", level: 78, category: "Tools", icon: "git-branch" },
];

export const softSkills = [
  { name: "Problem Solving", level: 90, category: "Quality" },
  { name: "Critical Thinking", level: 78, category: "Quality" },
  { name: "Teamwork", level: 90, category: "Teamwork" },
  { name: "Adaptability", level: 90, category: "Process" },
  { name: "Responsibility", level: 90, category: "Process" },
  { name: "Self-learning", level: 78, category: "Process" },
];

export const timeline = [
  { year: "2022", title: "Started programming", text: "Wrote my first lines of code and fell for how it feels to build something from nothing." },
  { year: "2023", title: "First websites", text: "Built HTML, CSS, and JavaScript sites and started learning React." },
  { year: "2024", title: "Backend with Django", text: "Learned Python and Django, connected databases, and understood the full stack." },
  { year: "2025", title: "Real projects", text: "Shipped complete apps end to end — design, frontend, backend, and deployment." },
  { year: "2026", title: "Ready for internship", text: "Looking for a role where I can learn from a strong team and contribute real work." },
];

export type Activity = {
  id: string;
  title: string;
  role: string;
  year: string;
  color: string; // fallback gradient shown until you add a real photo
  image?: string; // put a real photo in /public/activities/ then set e.g. "/activities/1.jpg"
  size: "lg" | "md" | "sm"; // controls tile size in the bento gallery
  imagePosition?: string; // CSS background-position override, e.g. "center 65%" — defaults to "center 20%"
  youtubeUrl?: string; // adds a "Watch on YouTube" button in the detail popup
};

// EDIT ME: replace with your real university activities. For each one, drop a
// photo into /public/activities/ and set `image` to its path (e.g. "/activities/1.jpg").
// Until you add a photo, a colored placeholder with an icon is shown instead.
export const activities: Activity[] = [
  { id: "a1", title: "IT Night", role: "กิจกรรมการแสดงงานเลี้ยงของสาขา", year: "2024", color: "violet", size: "lg", image: "/activities/activity-1.jpg" },
  { id: "a2", title: "วันวิทยาศาสตร์", role: "กิจกรรมวันวิทยาศาสตร์สาขา", year: "2025", color: "amber", size: "md", image: "/activities/activity-2b.jpg" },
  { id: "a3", title: "ถ่ายรายการของคณะ", role: "กิจกรรมของคณะ", year: "2024", color: "cyan", size: "md", image: "/activities/activity-3.jpg", imagePosition: "center 65%" },
  { id: "a4", title: "เดินขบวนของสาขา", role: "กิจกรรมของสาขา", year: "2024", color: "rose", size: "sm", image: "/activities/activity-4.jpg" },
  { id: "a5", title: "นักแสดงโปรเจคสาขา", role: "กิจกรรมของสาขา", year: "2023", color: "violet", size: "sm", image: "/activities/activity-5.jpg", imagePosition: "center 65%" },
  { id: "a6", title: "SciPlearn UBU EP4", role: "จุลินทรีย์กับความสะอาด: อยู่ตรงไหนในบ้านบ้าง?", year: "2025", color: "cyan", size: "lg", image: "/activities/activity-6.jpg", youtubeUrl: "https://www.youtube.com/watch?v=AKt39ZkViDE" },
  { id: "a7", title: "Staff Open House 2568", role: "เจ้าหน้าที่งาน Open House", year: "2025", color: "violet", size: "md", image: "/activities/activity-7.jpg" },
  { id: "a8", title: "เข้าร่วมกิจกรรมอบรม IT", role: "กิจกรรมของสาขา", year: "2024", color: "amber", size: "md", image: "/activities/activity-8.jpg", imagePosition: "center 60%" },
  { id: "a9", title: "เข้าร่วมแสดงโชว์งานสาขา ICT", role: "กิจกรรมของสาขา", year: "2024", color: "rose", size: "md", image: "/activities/activity-9.jpg" },
  { id: "a10", title: "เดินขบวนของคณะ", role: "แข่งประเพณีไทย", year: "2024", color: "violet", size: "md", image: "/activities/activity-10.jpg", imagePosition: "center 80%" },
  { id: "a11", title: "แข่งบาสของสาขา", role: "กิจกรรมของสาขา", year: "2024", color: "cyan", size: "md", image: "/activities/activity-11.jpg" },
  { id: "a12", title: "Just Say No บุหรี่ไฟฟ้า", role: "กิจกรรมรณรงค์ของสาขา", year: "2024", color: "amber", size: "md", image: "/activities/activity-12.jpg", youtubeUrl: "https://www.youtube.com/watch?v=2zuwcoYDzdk" },
];

export type Project = {
  id: string;
  name: string;
  short: string;
  tags: string[];
  github?: string;
  demo?: string;
  image: string; // gradient key used as fallback background
  photo?: string; // real photo path (e.g. "/work/parttime.jpg"); overrides the gradient when set
  photoPosition?: string; // CSS background-position for the bar crop, e.g. "75% 55%" — defaults to "center"
  photos?: string[]; // extra photos shown in the detail view gallery (falls back to `photo` if empty)
  displayKind?: "experience"; // shows the "Experience" tag/icon instead of "Project" on the bar
  problem?: string;
  solution: string;
  period?: string; // e.g. "1 year" — shown as a small badge under the title
  features: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "p1",
    name: "ระบบเลือกตั้งสภานักศึกษา",
    short: "ระบบเลือกตั้งออนไลน์ที่บันทึกคะแนนเสียงผ่าน Smart Contract บน Ethereum",
    tags: ["Solidity", "Blockchain", "Node.js"],
    image: "violet",
    photo: "/work/p1-detail1.jpg",
    photos: ["/work/p1-cover.jpg", "/work/p1-detail1.jpg", "/work/p1-detail2.jpg"],
    period: "3 เดือน",
    solution: "ระบบเลือกตั้งสภานักศึกษาที่พัฒนาขึ้นเพื่อมหาวิทยาลัยอุบลราชธานี ช่วยยกระดับความโปร่งใสของการเลือกตั้ง ด้วยการบันทึกคะแนนเสียงผ่าน Smart Contract บน Ethereum Blockchain แทนฐานข้อมูลทั่วไป เพื่อรับประกันว่าคะแนนที่บันทึกแล้วจะไม่สามารถถูกแก้ไขย้อนหลังได้ พัฒนาด้วยสถาปัตยกรรม 3 ชั้น (Frontend, Backend, Blockchain) ออกแบบให้ใช้งานง่ายเหมือนเว็บทั่วไป แม้ผู้ใช้จะไม่มีความรู้ด้าน Cryptocurrency มาก่อน",
    features: [
      "ออกแบบ Smart Contract ด้วย Solidity พร้อมกลไกป้องกันการลงคะแนนซ้ำ 2 ชั้น (อีเมลและ Wallet Address)",
      "ยืนยันตัวตนผ่าน Google OAuth 2.0 จำกัดสิทธิ์เฉพาะอีเมลมหาวิทยาลัย",
      "สร้าง Wallet อัตโนมัติจากอีเมลผู้ใช้ด้วยฟังก์ชัน Hash (Keccak-256) โดยไม่ต้องติดตั้ง Digital Wallet เอง",
      "Deploy Smart Contract บน Ethereum Sepolia Testnet ผ่าน Hardhat และตรวจสอบผลผ่าน Etherscan",
      "เชื่อมต่อ Backend (Node.js + Express.js) กับ Blockchain ผ่าน Ethers.js",
      "Admin Dashboard จัดการผู้สมัคร เปิด-ปิดช่วงเวลาเลือกตั้ง และดูสถิติแบบเรียลไทม์",
    ],
    tech: ["Solidity", "Node.js", "Express.js", "Ethers.js", "Hardhat"],
  },
  {
    id: "p2",
    name: "Part-Time Work",
    short: "Restaurant Staff & Service Assistant — Sunee Grand Hotel",
    tags: ["งานบริการ", "การทำงานเป็นทีม"],
    image: "cyan",
    photo: "/work/parttime.jpg",
    photoPosition: "75% 55%",
    photos: ["/work/pt1.jpg", "/work/pt2.jpg", "/work/pt3.jpg", "/work/pt4.jpg", "/work/parttime.jpg"],
    displayKind: "experience",
    period: "ทำงาน 1 ปี",
    solution: "ทำงานเป็นพนักงานโรงแรมที่ Sunee Grand Hotel ในตำแหน่งพนักงานเสิร์ฟอาหาร รับผิดชอบการรับออเดอร์ เสิร์ฟอาหารและเครื่องดื่ม เช็คบิลและทำหน้าที่แคชเชียร์ พร้อมช่วยดูแลแขกที่เข้าพักตั้งแต่ต้นจนจบการให้บริการ",
    features: ["รับออเดอร์และเสิร์ฟอาหาร-เครื่องดื่ม", "เช็คบิลและทำหน้าที่แคชเชียร์", "ชงเครื่องดื่มค็อกเทล", "ช่วยถือกระเป๋าและดูแลแขกที่เข้าพัก"],
    tech: ["การสื่อสาร", "ความละเอียดรอบคอบ", "การทำงานภายใต้ความกดดัน"],
  },
  {
    id: "p3",
    name: "Figma & UX/UI",
    short: "ออกแบบร้านค้าด้วย Figma",
    tags: ["Figma", "UX/UI"],
    demo: "https://www.figma.com/proto/34nHU4yckOZAWfQOpOYfKy/Untitled?node-id=61-98&starting-point-node-id=59%3A86&t=uRAoSirFhinMkj5x-1",
    image: "amber",
    photo: "/work/fg1.jpg",
    photos: ["/work/fg1.jpg", "/work/fg2.jpg", "/work/fg3.jpg", "/work/fg4.jpg", "/work/fg5.jpg", "/work/fg6.jpg", "/work/fg7.jpg", "/work/fg8.jpg", "/work/fg9.jpg"],
    solution: "โปรเจกต์ฝึกออกแบบแอปสั่งอาหารสำหรับร้านก๋วยเตี๋ยว โดยเริ่มจากลองใช้งานร้านจริงเพื่อดูว่าลูกค้าสั่งอาหารกันยังไง แล้วนำปัญหาที่เจอมาวางเป็นขั้นตอนการสั่งซื้อในแอป ก่อนลงมือออกแบบและทำเป็น Prototype ที่กดใช้งานได้จริงใน Figma",
    features: [
      "สำรวจปัญหาการสั่งอาหารของร้านจริงก่อนเริ่มออกแบบ",
      "จัดวางโครงหน้าจอ (Wireframe) ตามลำดับขั้นตอนการสั่งซื้อ",
      "ออกแบบ UI ให้เข้ากับธีมร้าน ตั้งแต่หน้าเมนูจนถึงหน้าชำระเงิน",
      "ทำ Prototype เชื่อมทุกปุ่มให้กดสั่งอาหารได้ครบตั้งแต่เลือกเมนูจนจ่ายเงิน",
    ],
    tech: ["Figma", "UX Research", "UI Design", "Prototyping"],
  },
  {
    id: "p4",
    name: "QA Testing – ToolsQA Practice Form",
    short: "ฝึกเขียนและทดสอบ Test Case บนเว็บฝึก QA จริง",
    tags: ["Manual Testing", "QA"],
    image: "rose",
    photo: "/work/qa-cover.jpg",
    photos: ["/work/qa-cover.jpg", "/work/qa1.jpg", "/work/qa2.jpg", "/work/qa3.jpg", "/work/qa4.jpg"],
    solution: "ทดสอบฟอร์มลงทะเบียนนักศึกษาบนเว็บ ToolsQA (demoqa.com) ซึ่งเป็นเว็บฝึกทดสอบที่ใช้กันแพร่หลายในวงการ QA โดยออกแบบ Test Case ครอบคลุมการกรอกข้อมูลต่างๆ ในฟอร์ม บันทึกผลการทดสอบ พร้อมเขียนรายงานบั๊กที่พบแบบมาตรฐาน",
    features: [
      "ออกแบบและทดสอบ Test Case 6 เคส ครอบคลุมฟอร์มลงทะเบียนนักศึกษา",
      "พบบั๊ก 1 รายการ: ระบบยอมให้ Submit สำเร็จ ทั้งที่ไม่ได้กรอกอีเมล",
      "เขียน Bug Report ตามมาตรฐาน ระบุ Severity และ Priority",
      "สรุปผลทดสอบ: ผ่าน 5 เคส ไม่ผ่าน 1 เคส",
    ],
    tech: ["Manual Testing", "Test Case Design", "Bug Reporting"],
  },
];

export const experience: { role: string; org: string; period: string; text: string }[] = [];

export const certificates = [
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2023", color: "violet" },
  { title: "JavaScript Algorithms", issuer: "freeCodeCamp", year: "2024", color: "amber" },
  { title: "Python for Everybody", issuer: "Coursera", year: "2024", color: "cyan" },
  { title: "Git & GitHub Basics", issuer: "Online Course", year: "2023", color: "rose" },
];

export const github = {
  username: "yourusername",
  repos: 24,
  stars: 38,
  contributions: 640,
  topLangs: [
    { name: "JavaScript", pct: 34 },
    { name: "TypeScript", pct: 26 },
    { name: "Python", pct: 22 },
    { name: "CSS", pct: 12 },
    { name: "HTML", pct: 6 },
  ],
};
