import React from "react";
import "./Testimonials.css";

const testimonialsData = [
    {
        name: "Geetha P",
        role: "Student",
        course: "BSC",
        image: "https://img.freepik.com/premium-photo/joyful-girl-student-embracing-knowledge_280538-9413.jpg",
        testimonial:
            "Our College is a hub of civility, camaraderie, and positivity. With an exceptional faculty dedicated to preparing and inspiring students for a bright future, the campus provides a holistic environment encompassing student activities, housing, and overall campus life.",
    },
    {
        name: "Priya M",
        role: "Student",
        course: "B.Tech in Computer Science",
        image: "https://img.freepik.com/premium-photo/girl-with-glasses-holding-book-book-that-says-word-it_1022157-11333.jpg",
        testimonial:
            "Being part of this college has been a transformative experience. The faculty’s commitment to student success is truly commendable. The guidance from professors has helped me build strong technical skills.",
    },
    {
        name: "Naveen",
        role: "Student",
        course: "MCA",
        image: "https://img.freepik.com/premium-photo/young-male-indian-student-isolated-white-background_582637-21686.jpg",
        testimonial:
            "Choosing this college for my MBA was one of the best decisions. The structured curriculum, leadership programs, and networking opportunities have contributed immensely to my personal and professional growth.",
    },
];

const Testimonials = () => {
    return (
        <div className="testimonials-container">
            <h2>Testimonials</h2>
            <div className="testimonials-list">
                {testimonialsData.map((student, index) => (
                    <div key={index} className="testimonial-card">
                        <img src={student.image} alt={student.name} className="student-image" />
                        <h3 className="student-name">{student.name}</h3>
                        <p className="student-role">{student.role}</p>
                        <p className="student-course">{student.course}</p>
                        <p className="testimonial-text">"{student.testimonial}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
