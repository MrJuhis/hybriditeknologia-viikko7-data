import {useState} from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {TextInput} from "react-native-paper";

type Weather = {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
};

export default function Home() {
    const [city, setCity] = useState("");
    const [data, setData] = useState<Weather>();

    async function GetWeather() {
        //const url = `${this.baseUrl}?lat=${lat}&lon=${lon}&appid=${this.baseToken}&units=metric`;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.EXPO_PUBLIC_WEATHER_API}&units=metric`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            setData(data.main);
            console.log(data.main);
        } catch (error) {
            console.error("Error fetching weather data:", error);
            throw error;
        }
    }

        return (
            <View style={styles.container}>
                <Text style={styles.text}>{"Enter city: "}</Text>
                <TextInput style={styles.textinput} onChangeText={setCity}/>
                <Button title={"Search"} onPress={GetWeather}></Button>
                {data && (
                    <View style={styles.container}>
                        <Text style={styles.text}>Temperature: {data.temp}</Text>
                        <Text style={styles.text}>Humidity: {data.humidity}</Text>
                    </View>
                )}
            </View>
        );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justifyContent: 'center',
    },
    textinput: {
        width: 150,
        height: 50,
        alignSelf: "center",
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        position: 'absolute',
        justifyContent: 'center',
        bottom: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        paddingHorizontal: 64,
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
    text: {
        textAlign: "center",
        padding: 5,
        fontSize: 20,
        fontWeight: 'bold',
        backgroundColor: 'black',
        color: "white",
    },

}
);
