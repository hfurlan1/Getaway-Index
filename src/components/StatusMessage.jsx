// Shows one short message to the user: loading, error, or "no results"
// It receives the text to show from its parent through the "text" prop

function StatusMessage({ text }) {
    // <p> is a paragraph. The class lets us style it in App.css
    return <p className="status-message">{text}</p>
}

export default StatusMessage