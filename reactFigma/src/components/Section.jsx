export default function Section ({title,children}){
    return (
        <section className="section">
            <h3>{title}</h3>
            <p>{children}</p>
        </section>
    )
}