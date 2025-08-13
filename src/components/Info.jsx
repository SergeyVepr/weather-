import {useSelector} from "react-redux";


const Info = () => {

    const city = useSelector(state => state.weather.city);

    return (

        <div>
            <h1>Weather application</h1>\
            {!city ? <p>Your city weather </p> : <p> Your city, {city}</p>}

        </div>
    );
}

export default Info;