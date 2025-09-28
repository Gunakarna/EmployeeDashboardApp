// localStorage.clear();

const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Design Homepage",
        description: "Create UI for the homepage in Figma",
        date: "2025-09-01",
        category: "Design",
        active: true,
        newtask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Fix Login Bug",
        description: "Resolve authentication error on login page",
        date: "2025-09-02",
        category: "Development",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Write Unit Tests",
        description: "Add unit tests for user service functions",
        date: "2025-09-03",
        category: "Testing",
        active: false,
        newtask: false,
        completed: true,
        failed: false,
      },
    ],
    taskCount: { active: 2, newtask: 1, completed: 1, failed: 0 },
  },
  {
    id: 2,
    firstname: "Isha",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Update Navbar",
        description: "Redesign navbar with responsive layout",
        date: "2025-09-04",
        category: "Design",
        active: true,
        newtask: true,
        completed: false,
        failed: false,
      },
      {
        title: "API Integration",
        description: "Connect frontend with user authentication API",
        date: "2025-09-05",
        category: "Development",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 2, newtask: 1, completed: 0, failed: 0 },
  },
  {
    id: 3,
    firstname: "Rohan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Backup",
        description: "Schedule weekly database backups",
        date: "2025-09-06",
        category: "Maintenance",
        active: false,
        newtask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Performance Testing",
        description: "Load test dashboard with 1000 users",
        date: "2025-09-07",
        category: "Testing",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 1, newtask: 1, completed: 1, failed: 0 },
  },
  {
    id: 4,
    firstname: "Priya",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Bug Triage",
        description: "Review and prioritize reported bugs",
        date: "2025-09-08",
        category: "QA",
        active: true,
        newtask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Fix Logout Issue",
        description: "Resolve session not clearing properly",
        date: "2025-09-09",
        category: "Development",
        active: true,
        newtask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 2, newtask: 1, completed: 0, failed: 0 },
  },
  {
    id: 5,
    firstname: "Karan",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Documentation Update",
        description: "Update README with setup instructions",
        date: "2025-09-10",
        category: "Documentation",
        active: true,
        newtask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Code Review",
        description: "Review pull requests for frontend repo",
        date: "2025-09-11",
        category: "Review",
        active: false,
        newtask: false,
        completed: true,
        failed: false,
      },
    ],
    taskCount: { active: 1, newtask: 1, completed: 1, failed: 0 },
  },
];

const admin = {
  id: 101,
  email: "admin@example.com",
  password: "123",
  name: "Admin User",
  role: "admin",
};

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  console.log(employees, admin, "from local storage");
};
