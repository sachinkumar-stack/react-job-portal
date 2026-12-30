import React from "react";
import Card from "./Component/Card";
// import navbar from "./Component/navbar";
// import New from "./Component/New";
// import Button from "./Component/Button";
// import Welcome from "./Component/Welcome";
// import Condition from "./Component/Condition";

const App = () => {
  const jobs = [
  {
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    name: "Software Development Engineer II",
    company: "Amazon",
    datePosted: "21 days ago",
    type: "Full-time",
    level: "Mid-level",
    pay: "$30–50/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/028/339/965/original/microsoft-icon-logo-symbol-free-png.png",
    name: "Principal Customer Experience Engineer Manager",
    company: "Microsoft",
    datePosted: "5 days ago",
    type: "Full-time",
    level: "Senior-level",
    pay: "$55–85/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://applescoop.org/image/story/76316045115487008-10311484136811093.jpeg",
    name: "IN-Technical Specialist",
    company: "Apple",
    datePosted: "1 day ago",
    type: "part-time",
    level: "Junior-level",
    pay: "$12–20/hour",
    location: "Various locations, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.m6U18tb7HP38-Aoc1JM4LwHaHa?r=0&pid=CanonicalCanvas",
    name: "Software Development Engineer in Test II",
    company: "Nvidia",
    datePosted: "18 days ago",
    type: "Full-time",
    level: "Mid-level",
    pay: "$25–40/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/028/339/965/original/microsoft-icon-logo-symbol-free-png.png",
    name: "Quality Lead - Leased Data Center Delivery",
    company: "Microsoft",
    datePosted: "5 days ago",
    type: "Full-time",
    level: "Senior-level",
    pay: "$35–55/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://wallpaperaccess.com/full/886208.jpg",
    name: "Software Dev Engineer  ",
    company: "Tesla",
    datePosted: "21 days ago",
    type: "Full-time",
    level: "Junior-level",
    pay: "$20–32/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://applescoop.org/image/story/76316045115487008-10311484136811093.jpeg",
    name: "Java Application Support Engineer",
    company: "Apple",
    datePosted: "13 days ago",
    type: "Full-time",
    level: "Mid-level",
    pay: "$25–40/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    name: "Software Development Engineer, Advertising Trust",
    company: "Amazon",
    datePosted: "13 days ago",
    type: "Full-time",
    level: "Mid-level",
    pay: "$30–45/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/028/339/965/original/microsoft-icon-logo-symbol-free-png.png",
    name: "Senior Software Engineer - Distributed Systems",
    company: "Microsoft",
    datePosted: "8 days ago",
    type: "Full-time",
    level: "Senior-level",
    pay: "$40–65/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://cdn.freebiesupply.com/images/thumbs/2x/oracle-logo.png",
    name: "Software Development Engineer II",
    company: "Oracle",
    datePosted: "18 days ago",
    type: "Full-time",
    level: "Mid-level",
    pay: "$30–50/hour",
    location: "Bengaluru, India"
  }
];
  return (
    <div className="parent">
      {jobs.map(function(elem, idx){
        return <div key={idx} >
          <Card company = {elem.company} datePosted = {elem.datePosted} name={elem.name} type = {elem.type} level = {elem.level} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo} />

        </div>
      } )}
    </div>
  );
};
export default App;
