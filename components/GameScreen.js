import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const generateSecretNumber = () => {
    let num = Math.floor(1000 + Math.random() * 9000); 
    return num.toString(); 
};
const checkGuess = (secret, guess) => {
    const feedbackArray = [];
    for (let i = 0; i < 4; i++) {
        const guessDigit = parseInt(guess[i]);
        const secretDigit = parseInt(secret[i]);
        
        if (guessDigit === secretDigit) {
            feedbackArray.push('*'); 
        } else if (guessDigit > secretDigit) {
            feedbackArray.push('+'); 
        } else {
            feedbackArray.push('-'); 
        }
    }
    return feedbackArray;
};

export default function GameScreen() {

    const [secretNumber, setSecretNumber] = useState(generateSecretNumber());
    const [guess, setGuess] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [currentFeedback, setCurrentFeedback] = useState([]); 
    const [gameStatus, setGameStatus] = useState('playing'); 

    const handleGuess = () => {
        if (guess.length !== 4) {
            Alert.alert("Erreur", "Veuillez entrer un nombre de 4 chiffres.");
            return;
        }

        if (gameStatus === 'won') {
             Alert.alert("Partie Terminée", `Le nombre était ${secretNumber}. Veuillez cliquer sur "Nouvelle Partie".`);
             return;
        }

        const feedbackArray = checkGuess(secretNumber, guess);
        setAttempts(attempts + 1); 
        setCurrentFeedback(feedbackArray);
        if (feedbackArray.join('') === '****') {
            setGameStatus('won');
            Alert.alert(
                "VICTOIRE !",
                `Félicitations! vous avez trouvé le nombre ${secretNumber} en ${attempts} tentatives.`,
                [{ text: "Nouvelle Partie", onPress: resetGame }]
            );
        }
                setGuess('');
    };
    
    
    const resetGame = () => {
        setSecretNumber(generateSecretNumber());
        setGuess('');
        setAttempts(0);
        setCurrentFeedback([]);
        setGameStatus('playing');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Devinez le nombre secret (4 chiffres)</Text>
            
            <View style={styles.statsContainer}>
                 <Text style={styles.attemptsText}>Tentatives: <Text style={{ fontWeight: 'bold' }}>{attempts}</Text></Text>
            </View>

            <TextInput
                style={styles.input}
                keyboardType="number-pad"
                maxLength={4}
                value={guess}
                onChangeText={setGuess}
                placeholder="Votre proposition (ex: 1234)"
                editable={gameStatus === 'playing'} 
            />

            <Button 
                title="Vérifier" 
                onPress={handleGuess} 
                disabled={gameStatus === 'won' || guess.length !== 4} 
            />
            
            <View style={styles.separator} />

            <Button 
                title="Nouvelle Partie" 
                onPress={resetGame} 
                color="#FF9800"
            />
            {currentFeedback.length > 0 && (
                <View style={styles.feedbackContainer}>
                    <Text style={styles.feedbackLabel}>Résultat de la dernière tentative:</Text>
                    <Text style={styles.feedbackText}>
                        <Text style={styles.feedbackSymbols}>{currentFeedback.join(' ')}</Text>
                    </Text>
                    <Text style={styles.instructions}>(* : Match, + : Trop grand, - : Trop petit)</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#333',
        textAlign: 'center',
    },
    statsContainer: {
        marginBottom: 20,
        padding: 10,
        backgroundColor: '#E8F5E9',
        borderRadius: 5,
    },
    attemptsText: {
        fontSize: 18,
        color: '#004D40',
    },
    input: {
        width: '100%',
        maxWidth: 300,
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 24,
        textAlign: 'center',
        letterSpacing: 10,
        backgroundColor: '#fff',
        marginBottom: 20,
    },
    separator: {
        height: 10,
    },
    feedbackContainer: {
        marginTop: 40,
        padding: 20,
        width: '100%',
        maxWidth: 300,
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 5,
        alignItems: 'center',
    },
    feedbackLabel: {
        fontSize: 16,
        marginBottom: 10,
        color: '#555',
    },
    feedbackText: {
        fontSize: 36,
        fontWeight: '900',
        color: '#388E3C',
        marginBottom: 5,
    },
    feedbackSymbols: {
        fontSize: 36,
        fontWeight: '900',
        color: '#388E3C',
    },
    instructions: {
        fontSize: 14,
        color: '#777',
        marginTop: 10,
    }
});