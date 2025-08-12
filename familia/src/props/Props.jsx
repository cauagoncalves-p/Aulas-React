const PropsEX = () =>{
    function Filho(props){
        return(
            <div>
                <p>Nome: {props.nome}</p>
                <p>Idade: {props.idade}</p>
            </div>
        )
    }

    function Pai(){
        return(
            <div>
                <p><Filho nome="Caua" idade="17"/></p>
            </div>
        )
    }

    return (
        <div>
            <Pai/>
        </div>
    )
}

export default PropsEX;