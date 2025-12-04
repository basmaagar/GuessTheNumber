import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

// --- LOGIQUE DU JEU ---

// Génère un nombre aléatoire à 4 chiffres (entre 1000 et 9999)
const generateSecretNumber = () => {
    let num = Math.floor(1000 + Math.random() * 9000); 
    return num.toString(); 
};

// Compare la tentative (guess) avec le nombre secret et retourne le feedback
const checkGuess = (secret, guess) => {
    const feedbackArray = [];
    for (let i = 0; i < 4; i++) {
        // IMPORTANT: On utilise parseInt pour comparer les valeurs numériques
        const guessDigit = parseInt(guess[i]);
        const secretDigit = parseInt(secret[i]);
        
        if (guessDigit === secretDigit) {
            feedbackArray.push('*'); // Chiffre correct à la bonne position
        } else if (guessDigit > secretDigit) {
            feedbackArray.push('+'); // Chiffre trop grand
        } else {
            feedbackArray.push('-'); // Chiffre trop petit
        }
    }
    return feedbackArray;
};

// --- COMPOSANT ÉCRAN DE JEU ---

export default function GameScreen() {
    // État du jeu
    const [secretNumber, setSecretNumber] = useState(generateSecretNumber());
    const [guess, setGuess] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [currentFeedback, setCurrentFeedback] = useState([]); 
    const [gameStatus, setGameStatus] = useState('playing'); // 'playing' ou 'won'

    const handleGuess = () => {
        if (guess.length !== 4) {
            // Afficher une alerte mais ne pas incrémenter le compteur
            Alert.alert("Erreur", "Veuillez entrer un nombre de 4 chiffres.");
            return;
        }

        if (gameStatus === 'won') {
             Alert.alert("Partie Terminée", `Le nombre était ${secretNumber}. Veuillez cliquer sur "Nouvelle Partie".`);
             return;
        }

        const feedbackArray = checkGuess(secretNumber, guess);
        
        // 1. Mise à jour du Compteur de Tentatives
        setAttempts(attempts + 1); 
        
        // 2. Mise à jour du Feedback Affiché
        setCurrentFeedback(feedbackArray);
        
        // 3. Condition de Victoire
        if (feedbackArray.join('') === '****') {
            setGameStatus('won');
            Alert.alert(
                "VICTOIRE !",
                `Félicitations! Vous avez trouvé le nombre ${secretNumber} en ${attempts} tentatives.`,
                // Utilisez une fonction fléchée pour réinitialiser le jeu après l'alerte
                [{ text: "Nouvelle Partie", onPress: resetGame }]
            );
        }

        // 4. Effacer l'input pour la prochaine tentative
        setGuess('');
    };
    
    // Fonction pour réinitialiser le jeu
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
                // Correct: utilisation d'une valeur booléenne
                disabled={gameStatus === 'won' || guess.length !== 4} 
            />
            
            <View style={styles.separator} />

            <Button 
                title="Nouvelle Partie" 
                onPress={resetGame} 
                color="#FF9800"
            />

            {/* Affichage du Feedback de la dernière tentative */}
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