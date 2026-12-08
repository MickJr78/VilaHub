import fs from 'fs';
import https from 'https';

https.get('https://servicodados.ibge.gov.br/api/v1/localidades/municipios', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const municipios = JSON.parse(data);
    generateSQL(municipios);
  });
}).on('error', (err) => {
  console.error('Error fetching data:', err);
});

function generateSQL(municipios) {
  const regionMap = {
    'N': 'Norte',
    'NE': 'Nordeste',
    'SE': 'Sudeste',
    'S': 'Sul',
    'CO': 'Centro-Oeste'
  };

  const sqlLines = [
    '-- VilaHub: Complete Brazilian municipalities seed (all 5570 from IBGE API)',
    '-- Source: IBGE API (https://servicodados.ibge.gov.br/api/v1/localidades/municipios)',
    '-- All municipalities start as \'directory\' status. Update to \'preparation\'/\'active\' as needed.',
    '',
    'INSERT INTO public.municipalities (ibge_code, name, state_code, region, status) VALUES'
  ];

  municipios.forEach((municipio, index) => {
    const ibgeCode = String(municipio.id).padStart(7, '0');
    const name = municipio.nome.replace(/'/g, "''");
    
    // Handle potential missing data
    let stateCode = '';
    let region = '';
    try {
      stateCode = municipio.microrregiao.mesorregiao.UF.sigla;
      const regionSigla = municipio.microrregiao.mesorregiao.UF.regiao.sigla;
      region = regionMap[regionSigla] || regionSigla;
    } catch (e) {
      console.warn(`Missing data for ${municipio.nome} (${ibgeCode})`);
      return; // Skip this municipality
    }
    
    const line = `('${ibgeCode}', '${name}', '${stateCode}', '${region}', 'directory')${index === municipios.length - 1 ? ';' : ','}`;
    sqlLines.push(line);
  });

  sqlLines.push('');
  sqlLines.push('ON CONFLICT (ibge_code) DO UPDATE SET');
  sqlLines.push('  name = EXCLUDED.name,');
  sqlLines.push('  state_code = EXCLUDED.state_code,');
  sqlLines.push('  region = EXCLUDED.region,');
  sqlLines.push('  updated_at = now();');

  fs.writeFileSync('supabase/seed_complete.sql', sqlLines.join('\n'));
  console.log(`Generated seed_complete.sql with ${municipios.length} municipalities`);
}