// localStorage.clear()
const employees = [
  {
    id: 1,
    firstname: "Ayaan",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        title: "Fix login bug",
        description: "Resolve issue with JWT validation",
        date: "2025-09-18",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update README",
        description: "Add setup instructions for new devs",
        date: "2025-09-17",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Optimize middleware",
        description: "Refactor auth middleware for performance",
        date: "2025-09-16",
        category: "Backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstname: "Zoya",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Design dashboard UI",
        description: "Create mockups for analytics dashboard",
        date: "2025-09-18",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Dropdown bug",
        description: "Fix dropdown not rendering in EJS",
        date: "2025-09-17",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Socket.IO test",
        description: "Test real-time message rendering",
        date: "2025-09-15",
        category: "Realtime",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Add file upload",
        description: "Integrate Multer for profile images",
        date: "2025-09-14",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstname: "Ishaan",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Monitor server",
        description: "Set up basic CPU usage logging",
        date: "2025-09-18",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Refactor routes",
        description: "Modularize blog routes using Express Router",
        date: "2025-09-16",
        category: "Backend",
        active: true,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix path error",
        description: "Resolve static file path issue",
        date: "2025-09-15",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Add analytics",
        description: "Track user visits with middleware",
        date: "2025-09-14",
        category: "Analytics",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Test redirect",
        description: "Verify short ID redirect logic",
        date: "2025-09-13",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstname: "Meera",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        title: "Style chat UI",
        description: "Improve message bubble layout",
        date: "2025-09-18",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Debug EJS view",
        description: "Fix rendering error in comment section",
        date: "2025-09-17",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Setup Discord bot",
        description: "Create bot to generate short IDs",
        date: "2025-09-16",
        category: "Integration",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstname: "Karan",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Validate tokens",
        description: "Ensure secure access with JWT",
        date: "2025-09-18",
        category: "Security",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix reference bug",
        description: "Resolve undefined variable in route",
        date: "2025-09-17",
        category: "Debugging",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Deploy to server",
        description: "Push app to production environment",
        date: "2025-09-16",
        category: "Deployment",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Test file upload",
        description: "Check Multer integration with EJS form",
        date: "2025-09-15",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
]


  const admin = [{
    "id": 1,
    "firstname": "Admin",
    "email": "admin@example.com",
    "password": "123"
  }]



 export function setLocalStorage() {
    localStorage.setItem('employee',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))

  }

 export  function GetLocalStorage() {
    const employee = JSON.parse(localStorage.getItem('employee'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    return{employee,admin}
  }