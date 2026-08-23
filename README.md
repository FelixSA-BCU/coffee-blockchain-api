# Coffee Blockchain API
Ett backend-API byggt med Node.js och Express för att spåra kaffetransaktioner i en blockchain-baserad logistikliggare.
Projektet simulerar ett system där kaffeodlare, rosterier och kaféer kan registrera förflyttningar av kaffepartier. Transaktionerna samlas och lagras i block som skyddas med SHA-256 och Proof-of-Work.





## Tekniker
Projektet använder:

- Node.js
- Express
- Vitest
- Supertest
- Node.js Crypto
- JavaScript






## Installation
Klona projektet och installera dependencies:

```bash
npm install
```

## Starta servern
Starta API-servern med:

```bash
npm start
```

Servern körs som standard på:
http://localhost:3000

En annan port kan användas genom miljövariabeln `PORT`.







## Tester
Kör alla tester med:

```bash
npm test
```

Projektet använder Vitest för enhetstester och Supertest för integrationstester av Express-API:t.

### Test coverage
Kör coverage med:

```bash
npm run coverage
```

Senaste resultat:

| Coverage | Resultat |
|---|---:|
| Statements | 98.18% |
| Branches | 83.33% |
| Functions | 100% |
| Lines | 98.14% |

Projektet uppnår därmed kravet på minst 80% code coverage.






## API
API:t innehåller tre huvudsakliga endpoints.

### GET /blockchain
Returnerar den nuvarande blockkedjan och väntande transaktioner.
Exempel:
GET /blockchain

### POST /transactions
Lägger till en ny kaffetransaktion i `pendingTransactions`.

Exempel på request body:
{
  "sender": "Coffee Farm",
  "recipient": "Roastery",
  "batchId": "BATCH-001",
  "weightKg": 100
}

Alla fyra fält är obligatoriska.
Om ett obligatoriskt fält saknas returnerar API:t:
400 Bad Request

Valideringen hanteras av separat Express middleware.

### POST /mine
Mine:ar alla väntande transaktioner till ett nytt block.

POST /mine

Proof-of-Work körs för att hitta ett giltigt nonce och en hash som uppfyller blockkedjans difficulty.
När blocket har skapats läggs det till i kedjan och `pendingTransactions` töms.








## Blockchain
Varje transaktion innehåller:

sender
recipient
batchId
weightKg

Varje block innehåller:

index
timestamp
transactions
previousHash
nonce
hash

När en ny blockchain skapas genereras ett genesis block automatiskt.
Nya block skapas dynamiskt genom `mineBlock()` och hårdkodas inte.








## Proof-of-Work
Proof-of-Work implementeras med SHA-256 genom Node.js inbyggda `crypto`-modul.
Mining-algoritmen testar olika nonce-värden tills en hash hittas som börjar med det antal nollor som anges av blockkedjans difficulty.
I testmiljön används lägre difficulty för att undvika långsamma tester:

process.env.NODE_ENV === "test" ? 1 : 3

Det innebär:

Testmiljö: difficulty 1
Övriga miljöer: difficulty 3






## Validering av blockkedjan
Metoden `isChainValid()` kontrollerar blockkedjans integritet.
För varje block efter genesis-blocket kontrolleras:

1. Att blockets sparade hash fortfarande matchar en ny beräkning av blockets innehåll.
2. Att blockets `previousHash` matchar föregående blocks `hash`.

Om någon ändrar exempelvis en tidigare transaktion eller länken mellan två block returnerar metoden `false`.







## Test Driven Development
Projektet har utvecklats med Test Driven Development (TDD).

Arbetsflödet har varit:

Skriv test
   ↓
RED - testet misslyckas
   ↓
Commit av testet
   ↓
Implementera funktionaliteten
   ↓
GREEN - testet passerar
   ↓
Commit av implementationen

Detta arbetssätt har använts genom projektet, bland annat för hashing, Proof-of-Work, blockchain-validering, mining och API-endpoints.







### RED → GREEN commit-exempel
Nedan finns tre exempel där testet skrevs och committades innan implementationen.

#### 1. SHA-256 Hashing
RED - failing test:
[5d88fe7 - test: add failing test for blockchain hashing](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/5d88fe7)

GREEN - implementation:
[70b722b - feat: implement SHA-256 blockchain hashing](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/70b722b)

#### 2. Proof-of-Work
RED - failing test:
[defc2f5 - test: add failing proof of work test](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/defc2f5)

GREEN - implementation:
[9f03182 - feat: implement proof of work mining](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/9f03182)

#### 3. Chain Validation
RED - failing tests:
[98f7ce0 - test: add failing chain validation tests](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/98f7ce0)

GREEN - implementation:
[1017b57 - feat: implement blockchain validation](https://github.com/FelixSA-BCU/coffee-blockchain-api/commit/1017b57)





## TDD Screenshots
Nedan visas tre exempel på RED → GREEN-processen som användes under utvecklingen.

### 1. SHA-256 Hashing
RED - testet skrevs innan implementationen:
![Hashing RED](docs/screenshots/hash-red.png)

GREEN - implementationen är färdig och testet passerar:
![Hashing GREEN](docs/screenshots/hash-green.png)

### 2. Proof-of-Work
RED - testet för Proof-of-Work misslyckas innan metoden finns:
![Proof-of-Work RED](docs/screenshots/pow-red.png)

GREEN - Proof-of-Work är implementerad och testet passerar:
![Proof-of-Work GREEN](docs/screenshots/pow-green.png)

### 3. Chain Validation

RED - testerna för `isChainValid()` misslyckas innan metoden finns:
![Chain Validation RED](docs/screenshots/validation-red.png)

GREEN - `isChainValid()` är implementerad och testerna passerar:
![Chain Validation GREEN](docs/screenshots/validation-green.png)






## Projektstruktur

coffee-blockchain-api/
│
├── src/
│   ├── blockchain/
│   │   └── Blockchain.js
│   │
│   ├── middleware/
│   │   └── validateTransaction.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── blockchain.test.js
│   └── api.test.js
│
├── package.json
├── package-lock.json
└── README.md






## Sammanfattning
Projektet implementerar ett REST-API för en blockchain-baserad kaffelogistikliggare med SHA-256, Proof-of-Work, transaktioner, dynamisk mining, kedjevalidering och Express middleware.
Applikationen är testad med både enhetstester och integrationstester och har över 80% code coverage.