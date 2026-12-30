import React from "react";
import { Bookmark } from "lucide-react";

const card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img
          src={props.brandLogo} alt="Logo"
        />
        <button>
          Save <Bookmark size={12} />{" "}
        </button>
      </div>
      <div className="center">
        <h3>
          {props.company} <span>{props.datePosted}</span>
        </h3>
        <h2>{props.name}</h2>
        <div className="tag">
          <h4>{props.level}</h4>
          <h4>{props.type} </h4>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{props.pay} </h3>
          <p>{props.location} </p>
        </div>
        <button>Apply now </button>
      </div>
    </div>
  );
};

export default card;
