{/*
        var gk_isXlsx = false;
        var gk_xlsxFileLookup = {};
        var gk_fileData = {};
        function filledCell(cell) {
          return cell !== '' && cell != null;
        }
        function loadFileData(filename) {
        if (gk_isXlsx && gk_xlsxFileLookup[filename]) {
            try {
                var workbook = XLSX.read(gk_fileData[filename], { type: 'base64' });
                var firstSheetName = workbook.SheetNames[0];
                var worksheet = workbook.Sheets[firstSheetName];

                // Convert sheet to JSON to filter blank rows
                var jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, blankrows: false, defval: '' });
                // Filter out blank rows (rows where all cells are empty, null, or undefined)
                var filteredData = jsonData.filter(row => row.some(filledCell));

                // Heuristic to find the header row by ignoring rows with fewer filled cells than the next row
                var headerRowIndex = filteredData.findIndex((row, index) =>
                  row.filter(filledCell).length >= filteredData[index + 1]?.filter(filledCell).length
                );
                // Fallback
                if (headerRowIndex === -1 || headerRowIndex > 25) {
                  headerRowIndex = 0;
                }

                // Convert filtered JSON back to CSV
                var csv = XLSX.utils.aoa_to_sheet(filteredData.slice(headerRowIndex)); // Create a new sheet from filtered array of arrays
                csv = XLSX.utils.sheet_to_csv(csv, { header: 1 });
                return csv;
            } catch (e) {
                console.error(e);
                return "";
            }
        }
        return gk_fileData[filename] || "";
        }
        */}

        
        // Logique simple du jeu
        const choices = ['pierre', 'papier', 'ciseaux'];
        let playerScore = 0;
        let computerScore = 0;

        // Sélection des éléments
        const resultText = document.getElementById('result-text');
        const playerScoreText = document.getElementById('player-score');
        const computerScoreText = document.getElementById('computer-score');
        const choiceButtons = document.querySelectorAll('.choice-btn');
        const resetButton = document.querySelector('.reset-btn');

        // Gestion des clics sur les boutons de choix
        choiceButtons.forEach(button => {
            button.addEventListener('click', () => {
                const playerChoice = button.dataset.choice;
                const computerChoice = choices[Math.floor(Math.random() * 3)];
                playGame(playerChoice, computerChoice);
            });
        });

        // Gestion du bouton de réinitialisation
        resetButton.addEventListener('click', () => {
            playerScore = 0;
            computerScore = 0;
            playerScoreText.textContent = '0';
            computerScoreText.textContent = '0';
            resultText.textContent = 'Prête à jouer ? Choisis une option !';
        });

        // Logique du jeu
        function playGame(player, computer) {
            if (player === computer) {
                resultText.textContent = `Égalité ! Vous avez choisi ${player}.`;
            } else if (
                (player === 'pierre' && computer === 'ciseaux') ||
                (player === 'papier' && computer === 'pierre') ||
                (player === 'ciseaux' && computer === 'papier')
            ) {
                playerScore++;
                playerScoreText.textContent = playerScore;
                resultText.textContent = `Gagné ! ${player} bat ${computer}.`;
            } else {
                computerScore++;
                computerScoreText.textContent = computerScore;
                resultText.textContent = `Perdu ! ${computer} bat ${player}.`;
            }
        }
        