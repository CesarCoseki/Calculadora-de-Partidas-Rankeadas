let playerName = "Lyra";
let rankCalculator = winrate(1000, 20);
let rank = ""

function winrate(win, lose){
    return (win-lose)

}

switch(true){
    case rankCalculator < 10 :
        rank = "Ferro";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator > 11 && rankCalculator < 20 :
        rank = "Bronze";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator < 21 && rankCalculator < 50 :
        rank = "Prata";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator < 51 && rankCalculator < 80 :
        rank = "Ouro";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator < 81 && rankCalculator < 90 :
        rank = "Diamante";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator < 91 && rankCalculator < 100 :
        rank = "Lendário";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break

    case rankCalculator > 101 :
        rank = "Imortal";
        console.log (`O ${playerName} tem de saldo de ${rankCalculator} está no nível de ${rank}`);
        break
};


