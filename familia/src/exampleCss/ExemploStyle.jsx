const ExemploStyle = () =>{
    const meuEstilo = {
        color: "red",
        backgroundColor: "blue",
        padding: "10px",
        fontFamily: "Arial",
        textalign: "center"
    };

    const estiloTitulo = {
        backgroundColor: "yellow"
    };

    return(
        <div>
            <h1>Meu estilo</h1>
            <p style={meuEstilo}>Meu paragrafo</p>
        </div>
    );
}

export default ExemploStyle;


