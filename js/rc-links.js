---
layout: null
---
(() => {
  const BASE = {{ site.baseurl | jsonify }} || '';
  const POST_SLUGS = ["16S-rRNA-decoding-region-aptamer", "5HTP-aptamer", "A30-aptamer", "AML1(RUNX1)-aptamer", "AMPA-and-kainate-receptors_AB9-aptamer", "AMPA-receptors-Aptamer", "ATP-aptamer", "Activated-T-Cells-Nuclear-Factor-aptamer", "Adenine-aptamer", "Angiopoietin-2-aptamer", "Arginine-aptamer", "Aβ42-aptamer", "B1-CT-aptamer", "B4-25-aptamer", "Basic-fibroblast-growth-factor-aptamer", "Beetroot-aptamer", "Biotin-aptamer", "Bovine-factor-IX-aptamer", "Bovine-prion-protein-aptamer", "Bovine-thrombin-aptamer", "Breast-cancer-cells_HER2-aptamer", "Broccoli-aptamer", "C.albicans-aptamer", "CEA-aptamer", "CED-9-aptamer", "Cancer-antigen-72–4-aptamer", "Cell-line-Hep3B-CD133-aptamer", "Chemokine-CCL17-aptamer", "Chili-aptamer", "Chloramphenicol-aptamer", "Citrulline-aptamer", "Clivias-aptamer", "Clone-5-aptamer", "Codeine-aptamer", "Colicin-E3-aptamer", "Complement-component-5-aptamer", "Corn-aptamer", "CsrA-aptamer", "CypB-aptamer", "Cytohesin-2-aptamer", "D8-aptamer", "DIR2s-apt-aptamer", "DP3-aptamer", "Dopamine-aptamer", "Doxycyline-aptamer", "Drosophila-muscleblind-protein-Mbl-aptamer", "E2-aptamer", "E2F-E1-aptamer", "E2F1-aptamer", "ERα-aptamer", "Elongation-factor-SelB-aptamer", "Engineered-FKBP-protein_s23-aptamer", "Epithelial-growth-factor-receptor_J18-aptamer", "Escherichia-coli-aptamer", "FAD-aptamer", "FB-1-aptamer", "FMN-aptamer", "Factor-Xa-aptamer", "G6-16-aptamer", "GP2-aptamer", "GRK2-aptamer", "GTP-aptamer", "Gastrointestinal-cancer-antigen-50-aptamer", "Glioma-cells_GL56-aptamer", "GlnRs-aptamer", "GluR2-AMPA-receptors_AN58-aptamer", "Gp43-aptamer", "H3N2-aptamer", "H5N1_H7N7-Hemagglutinin-aptamer", "HBV-P-protein-aptamer", "HCV-NS3-protease_10G-1-aptamer", "HCV-NS3-protease_G9-II-aptamer", "HCV-NS5B-protein-aptamer", "HCV-NS5BΔC55-aptamer", "HIRRV-aptamer", "HIV-1-CA-aptamer", "HIV-1-PR-aptamer", "HIV-1-REV-peptide-aptamer", "HIV-1-RT-aptamer", "HIV-1-Rev-aptamer", "HIV-1-Rev-protein_59-aptamer", "HIV-1-Rev-protein_C52-aptamer", "HIV-1-TAR-RNA-aptamer", "HIV-1-Tat-protein-aptamer", "HIV-1-Tat-protein_Clone-31-aptamer", "HIV-1-integrase-aptamer", "HPV-16-E7-oncoprotein-aptamer", "HSV-1-US11-aptamer", "HTLV-1-Rex-peptide-aptamer", "HTLV-1-Tax-protein_YT1-aptamer", "Hamster-prion-protein-aptamer", "Hemagglutinin-(HA)-protein-aptamer", "Hemagglutinin-aptamer", "Hfq-aptamer", "Human-activated-protein-C-aptamer", "II-mini3-4-aptamer", "IL-17A-aptamer", "IL2-CD25-aptermer", "IgG-aptamer", "Integrin-beta-chain-2-(CD18)-aptamer", "Interleukin-6-receptor-domain-3-(IL-6R-D3)-aptamer", "J6f1-aptamer", "L-CCL2-aptamer", "L-SUP-A-004-aptamer", "L-selectin-aptamer", "Lividomycin-aptamer", "Lysozyme-aptamer", "MG-aptamer", "Mango-III-aptamer(YO3)", "Mango-aptamer(TO1-biotin)", "Mitochondrion-aptamer", "Mixed-lineage-leukemia-proteins-(MLL)-aptermer", "NF-kappaB-aptamer", "NFAT-aptamer", "NeomycinB-aptamer", "Neurotensin-receptor-NTS-1-aptamer", "OX40-aptamer", "Okra-aptamer", "PAI-1-aptamer", "PKC-aptamer", "PSMA-aptamer", "PTP1B-aptamer", "Pepocin-aptamer", "Pepper-aptamer", "Peptide-release-factor-1-aptamer", "Prostate-cancer-cells_E3-aptamer", "Protein-tyrosine-phosphatases-aptamer", "R5-helix-peptide-aptamer", "RANK-aptamer", "REases-KpnI-aptamer", "RF-1-aptamer", "RNA-dependent-RNA-polymerase-aptamer", "RNA-polymerase-(Pol)-II_FC-RNA-aptamer", "RNA-stem-loop-aptamer", "Raf-1-aptamer", "RhoBAST-aptamer", "Ribosomal-protein-S8-aptamer", "Ribostamycin-aptamer", "SARS-CoV-N-protein-aptamer", "SPC-aptamer", "SRB-2-aptamer", "Serine_arginine-rich-(SR)-proteins_B52-aptamer", "Sheep-prion-protein-aptamer", "Spinach-aptamer", "Squash-aptamer", "Streptomycin-aptamer", "Subtilisin-aptamer", "TCF-1-aptamer", "TMR-aptamer", "TNBC-aptamer", "TbRIII-aptamer", "TetR-aptamer", "Tetracycline-aptamer", "TfR-ECD-aptamer", "The-protein-calsenilin-aptamer", "Theophylline-aptamer", "Thrombin-aptamer", "Tobramycin-aptamer", "Trypanosome-VSG-aptamer", "Type-IVB-Pili-aptamer", "Tyr-1-aptamer", "Ubiquitin-carboxyl-terminal-hydrolase37-aptamer", "Upstream-of-N-Ras-aptamer", "VEGF-aptamer", "Vascular-endothelial-growth-factor-aptamer", "Vitamin-B12-aptamer", "WL-2-aptamer", "Wilms-tumor-protein-aptamer", "XBA-RNA-aptamer", "Yeast-phenylalanine-tRNA-aptamer", "ZAP-aptamer", "bFGF-aptamer", "bG40min-aptamer", "bacteriophage-MS2-coat-protein-aptamer", "cAMP-aptamer", "eIF4A-aptamer", "eIF4E-aptamer", "hTNF-α-aptamer", "polβ-aptamer", "rafl7s-aptamer", "tMG-RNA-aptamer", "β-catenin_pUC19-aptamer", "β55-aptamer"];
  const EXACT_MAP = Object.create(null);
  POST_SLUGS.forEach(s => {
    EXACT_MAP[s.toLowerCase()] = s;
    try { EXACT_MAP[decodeURIComponent(s).toLowerCase()] = s; } catch {}
  });

  const ALIAS_MAP = {
    '10g-1-aptamer': 'HCV-NS3-protease_10G-1-aptamer',
    'ca2+-binding-protein-aptamer': 'The-protein-calsenilin-aptamer',
    'colicin-prostate-cancer-cells_e3-aptamer': 'Colicin-E3-aptamer',
    'mixed-lineage-leukemia-proteins-aptermer': 'Mixed-lineage-leukemia-proteins-(MLL)-aptermer',
    'β2-microglobulin-fibrils_wl-2-aptamer': 'WL-2-aptamer',
    's23-aptamer': 'Engineered-FKBP-protein_s23-aptamer',
    'fc-rna-aptamer': 'RNA-polymerase-(Pol)-II_FC-RNA-aptamer',
    'epithelial-growth-factor-receptor_epithelial-growth-factor-receptor_j18-aptamer': 'Epithelial-growth-factor-receptor_J18-aptamer',
    'mango-aptamer': 'Mango-aptamer(TO1-biotin)',
    'mango-iii-aptamer': 'Mango-III-aptamer(YO3)',
    'neomycinb-rna-aptamer': 'NeomycinB-aptamer',
    'streptomycin-rna-aptamer': 'Streptomycin-aptamer',
    'tobramycin-rna-aptamer': 'Tobramycin-aptamer',
    'tat-aptamer': 'HIV-1-Tat-protein-aptamer',
    'theophylline-aptamer-nmr': 'Theophylline-aptamer',
    'aml1-runx1-aptamer': 'AML1(RUNX1)-aptamer'
  };

  window.rcResolveUrl = function rcResolveUrl(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    let url = raw.trim();
    if (!url || url.startsWith('#') || url.startsWith('mailto:') || url.startsWith('javascript:')) return url;

    // Normalize internal production host links to relative paths so local preview and V2 preview stay in-site
    url = url.replace(/^https?:\/\/aptamer\.ribocentre\.org(?=\/|$)/i, '');
    if (/^https?:\/\//i.test(url)) return url;

    if (!url.startsWith('/')) url = '/' + url;
    if (BASE && (url === BASE || url.startsWith(BASE + '/'))) {
      url = url.slice(BASE.length) || '/';
    }

    const qIdx = url.search(/[?#]/);
    const suffix = qIdx >= 0 ? url.slice(qIdx) : '';
    let path = qIdx >= 0 ? url.slice(0, qIdx) : url;

    const postMatch = path.match(/^\/_posts\/(.+)$/i);
    if (postMatch) {
      let rawSlug = postMatch[1].replace(/\.html$/i, '');
      let decodedSlug = rawSlug;
      try { decodedSlug = decodeURIComponent(rawSlug); } catch {}
      const key = decodedSlug.toLowerCase();
      const canonical = ALIAS_MAP[key] || EXACT_MAP[key] || rawSlug;
      const encoded = canonical.split('/').map(seg => encodeURIComponent(seg)).join('/');
      return `${BASE}/_posts/${encoded}.html${suffix}`;
    }

    return `${BASE}${path}${suffix}`;
  };
})();
