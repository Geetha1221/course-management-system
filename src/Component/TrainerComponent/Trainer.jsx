import React from "react";
import ReactDOM from "react-dom";
import './trainer.css'
const Trainer = () => {
    const trainers = [
        {
            id: 1,
            name: "Mohith R",
            subject: "Python ",
            experience: 3,
            image:"https://img.freepik.com/premium-photo/smart-attractive-professional-trainer-isolated-white-background_1000823-161665.jpg"

        },
        {
            id: 2,
            name: "Jyothsna M Gowda",
            subject: "Java",
            experience: 3,
            image:"https://img.freepik.com/premium-photo/business-egyptian-woman-office-with-formal-cloth_741910-14810.jpg?w=2000"
        },
        {
            id: 3,
            name: "Likith S",
            subject: "Testing",
            experience: 3,
            image:"https://tse3.mm.bing.net/th/id/OIP.ECMy4-SqY_uKqCjmLDYBJAAAAA?w=400&h=790&rs=1&pid=ImgDetMain&o=7&rm=3"

        },
        {
            id: 5,
            name: "Hrudya",
            subject: "J2EE",
            experience: 3,
            image:"https://img.freepik.com/premium-photo/headshot-photos-indian-women-dynamic-professions-occassions-indian-girl_978786-295.jpg?w=2000"

        },
        ,
        {
            id: 5,
            name: "Prajwal C ",
            subject: "MERN Stack",
            experience: 3,
            image:"https://img.freepik.com/premium-photo/british-man-portrait-standing-smiling_53876-347752.jpg"
        }
    ];

    return (
        <div className="app">
            <h1 className="title">Meet Our Trainers</h1>
            <div className="trainer-list">
                {trainers.map((trainer) => (
                    <div key={trainer.id} className="trainer-card">
                        <img
                            src={trainer.image}
                            alt={trainer.name}
                            className="trainer-image"
                        />
                        <div className="trainer-details">
                            <h3 className="trainer-name">{trainer.name}</h3>
                            <p className="trainer-subject">
                                <strong>Subject:</strong> {trainer.subject}
                            </p>
                            <p className="trainer-experience">
                                <strong>Experience:</strong> {trainer.experience} years
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Trainer;