import { Link } from "react-router-dom";

export default function Card(props) {
    const cardStyle = {
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        margin: "12px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        maxWidth: "300px",
        textAlign: "center",
        cursor: "pointer",
        textDecoration: "none", // remove underline
        color: "inherit",       // keep normal text color
        display: "block"        // make whole card clickable
    };

    return (
        <Link to={props.link} style={cardStyle}>
            <h1>{props.name}</h1>
            <p>{props.description}</p>
        </Link>
    );
}
