/**
 * Template de facture pour impression
 */

export function genererHTMLFacture(facture, societe) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Facture ${facture.numeroFacture}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            padding: 40px;
            color: #333;
        }
        
        .facture {
            max-width: 800px;
            margin: 0 auto;
            border: 2px solid #17a2b8;
            padding: 30px;
        }
        
        .header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #17a2b8;
        }
        
        .logo-section h1 {
            color: #17a2b8;
            font-size: 28px;
            margin-bottom: 5px;
        }
        
        .logo-section p {
            margin: 2px 0;
            font-size: 13px;
        }
        
        .facture-numero {
            font-size: 24px;
            color: #17a2b8;
            font-weight: bold;
            margin-bottom: 5px;
        }
        
        .facture-info p {
            margin: 3px 0;
            font-size: 13px;
        }
        
        .info-section {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        
        .info-box h3 {
            color: #17a2b8;
            font-size: 14px;
            margin-bottom: 10px;
            text-transform: uppercase;
        }
        
        .info-box p {
            margin: 3px 0;
            font-size: 13px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        
        th {
            background: #17a2b8;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 13px;
        }
        
        td {
            padding: 10px 12px;
            border-bottom: 1px solid #ddd;
            font-size: 13px;
        }
        
        .text-center { text-align: center; }
        .text-end { text-align: right; }
        
        .totaux {
            margin-top: 20px;
            text-align: right;
        }
        
        .totaux table {
            margin-left: auto;
            width: 350px;
        }
        
        .totaux td {
            padding: 8px;
            border: none;
        }
        
        .total-ttc {
            background: #f8f9fa;
            font-size: 18px;
            font-weight: bold;
            color: #17a2b8;
        }
        
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #ddd;
            text-align: center;
            font-size: 12px;
            color: #666;
        }
        
        .footer p {
            margin: 5px 0;
        }
        
        @media print {
            body { padding: 0; }
            .facture { border: none; }
        }
    </style>
</head>
<body>
    <div class="facture">
        <div class="header">
            <div class="logo-section">
                <h1>${societe?.nomSociete || 'Société'}</h1>
                <p>${societe?.type || ''}</p>
                <p>${societe?.email || ''}</p>
                <p>${societe?.contact || ''}</p>
                <p>${societe?.avenue || ''} ${societe?.numero || ''}</p>
                <p>${societe?.quartier || ''}, ${societe?.commune || ''}</p>
                <p>${societe?.ville || ''}</p>
            </div>
            <div class="facture-info" style="text-align: right;">
                <div class="facture-numero">${facture.numeroFacture}</div>
                <p>Date: ${formatDatePrint(facture.dateFacture)}</p>
                <p>Statut: <strong>${getStatutLabel(facture.statut)}</strong></p>
            </div>
        </div>

        <div class="info-section">
            <div class="info-box">
                <h3>Facturé à</h3>
                <p><strong>${facture.nomClient}</strong></p>
                ${facture.emailClient ? `<p>${facture.emailClient}</p>` : ''}
                ${facture.telephoneClient ? `<p>${facture.telephoneClient}</p>` : ''}
            </div>
            <div class="info-box" style="text-align: right;">
                <h3>Informations légales</h3>
                ${societe?.rccm ? `<p>RCCM: ${societe.rccm}</p>` : ''}
                ${societe?.idNat ? `<p>ID NAT: ${societe.idNat}</p>` : ''}
                ${societe?.impot ? `<p>N° IMPOT: ${societe.impot}</p>` : ''}
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>DÉSIGNATION</th>
                    <th class="text-center">QTÉ</th>
                    <th class="text-end">P.U. HT</th>
                    <th class="text-end">TOTAL</th>
                </tr>
            </thead>
            <tbody>
                ${facture.lignes.map(ligne => `
                    <tr>
                        <td>${ligne.nomArticle}</td>
                        <td class="text-center">${ligne.quantite}</td>
                        <td class="text-end">${formatMontantPrint(ligne.prixUnitaire)} FC</td>
                        <td class="text-end">${formatMontantPrint(ligne.total)} FC</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>

        <div class="totaux">
            <table>
                <tr>
                    <td><strong>Montant HT</strong></td>
                    <td class="text-end"><strong>${formatMontantPrint(facture.montantHT)} FC</strong></td>
                </tr>
                <tr>
                    <td>TVA (${facture.tauxTVA}%)</td>
                    <td class="text-end">${formatMontantPrint(facture.montantTVA)} FC</td>
                </tr>
                <tr class="total-ttc">
                    <td><strong>TOTAL TTC</strong></td>
                    <td class="text-end"><strong>${formatMontantPrint(facture.montantTTC)} FC</strong></td>
                </tr>
            </table>
        </div>

        <div class="footer">
            <p><strong>Merci de votre confiance !</strong></p>
            <p>${societe?.nomSociete || 'Société'} - ${societe?.contact || ''}</p>
            <p style="margin-top: 10px; font-size: 10px;">
                Cette facture a été générée électroniquement le ${formatDatePrint(new Date())}
            </p>
        </div>
    </div>

    <script>
        function formatMontantPrint(montant) {
            return new Intl.NumberFormat('fr-FR', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
            }).format(montant || 0)
        }
        
        function formatDatePrint(date) {
            return new Date(date).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        }
        
        function getStatutLabel(statut) {
            switch (statut) {
                case 'payee': return 'PAYÉE'
                case 'emise': return 'ÉMISE'
                case 'annulee': return 'ANNULÉE'
                default: return statut
            }
        }
    <\/script>
</body>
</html>`
}

export function formatMontantPrint(montant) {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(montant || 0)
}

export function formatDatePrint(date) {
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function getStatutLabel(statut) {
  switch (statut) {
    case 'payee': return 'PAYÉE'
    case 'emise': return 'ÉMISE'
    case 'annulee': return 'ANNULÉE'
    default: return statut
  }
}

export default {
  genererHTMLFacture,
  formatMontantPrint,
  formatDatePrint,
  getStatutLabel
}

