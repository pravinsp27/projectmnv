const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Chatbot Knowledge Base (Moved from Frontend)
const KNOWLEDGE_BASE = {
    greetings: ['hello', 'hi', 'hey', 'start'],
    admission: ['admission', 'apply', 'application', 'enroll', 'deadline', 'fee'],
    library: ['library', 'books', 'borrow', 'return', 'library hours'],
    exams: ['exam', 'schedule', 'grading', 'result', 'test'],
    housing: ['housing', 'dorm', 'hostel', 'accommodation'],
    contact: ['contact', 'email', 'phone', 'address', 'location'],
    courses: ['course', 'subject', 'major', 'degree', 'syllabus'],
};

const RESPONSES = {
    greetings: "Hello! Welcome to the University Helpdesk. I'm here to assist you with admissions, library services, exams, and more. How can I help you today?",
    admission: "Admissions for the upcoming Fall semester are currently open. You can apply through our online portal at apply.university.edu. The deadline is August 31st.",
    library: "The Central Library is open from 8 AM to 10 PM on weekdays and 10 AM to 6 PM on weekends. You can search the catalog online at lib.university.edu.",
    exams: "The final exam schedule has been published on the student portal. Please check 'My Exams' for your specific dates. Good luck!",
    housing: "We offer on-campus housing for freshmen and sophomores. Applications for dorms open on May 1st. Visit housing.university.edu for virtual tours.",
    contact: "You can reach the main office at (555) 123-4567 or email us at info@university.edu. Our campus is located at 123 Academic Way.",
    courses: "We offer over 50 undergraduate majors. You can view the full course catalog and syllabus on the academic website under 'Academics'.",
    default: "I'm not sure I understand. Could you try asking about admissions, library hours, exams, or housing? I'm still learning!"
};

// Route to handle chat messages
app.post('/api/chat', (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    const lowerText = message.toLowerCase();
    let categoryFound = 'default';

    for (const [category, keywords] of Object.entries(KNOWLEDGE_BASE)) {
        if (keywords.some(keyword => lowerText.includes(keyword))) {
            categoryFound = category;
            break;
        }
    }

    const responseText = RESPONSES[categoryFound];

    // Simulate some processing time
    setTimeout(() => {
        res.json({
            text: responseText,
            sender: 'bot',
            timestamp: new Date()
        });
    }, 500);
});

app.get('/', (req, res) => {
    res.send('University Helpdesk API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
