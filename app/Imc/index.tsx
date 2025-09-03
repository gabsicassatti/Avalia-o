import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Resultado() {
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [classificacao, setClassificacao] = useState('');
    const [resultado, setResultado] = useState('');

    const calcularImc = () => {
        const alturaEmNumero = parseFloat(altura);
        const pesoEmNumero = parseFloat(peso);

        if (!alturaEmNumero || !pesoEmNumero) {
            setResultado('Preencha os campos corretamente.');
            setClassificacao('');
            return;
        }

        const imc = pesoEmNumero / (alturaEmNumero * alturaEmNumero);
        setResultado(imc.toFixed(2));

        if (imc < 18.5) {
            setClassificacao('Abaixo do peso');
        } else if (imc < 25) {
            setClassificacao('Peso normal');
        } else if (imc < 30) {
            setClassificacao('Sobrepeso');
        } else {
            setClassificacao('Obesidade');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora de IMC - Aproveite+</Text>
            <TextInput style={styles.botaoInput} placeholder='Digite sua altura em metros: ' keyboardType="numeric" value={altura} onChangeText={setAltura}/>
            <TextInput style={styles.botaoInput} placeholder='Digite seu peso em KG: ' keyboardType="numeric" value={peso} onChangeText={setPeso} />

            <Pressable onPress={calcularImc}> <Text style={styles.botaoCalcular}>Calcular</Text> </Pressable>

            {resultado ? <Text style={styles.resultado}>IMC: {resultado}</Text> : null}
            {classificacao ? <Text style={styles.resultado}>Classificação: {classificacao}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    botaoInput: {
        borderColor: 'green',
        borderWidth: 3,
        width: '75%',
        margin: 10,
        fontSize: 15,
        padding: 8
    },
    title: {
        fontSize: 25,
        marginBottom: 20
    },
    botaoCalcular: {
        fontSize: 17,
        backgroundColor: '#55a51fff',
        borderRadius: 50,
        paddingVertical: 10,
        paddingHorizontal: 50,
        marginTop: 20,
        color: 'white',
        textAlign: 'center'
    },
    resultado: {
        fontSize: 18,
        marginTop: 20
    }
});
