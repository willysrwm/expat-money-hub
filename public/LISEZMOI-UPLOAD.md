# Batch « Logo + Sitemap + Pages Guides » — Instructions d'upload GitHub

**13 fichiers à envoyer, dans 4 dossiers.** Le site se redéploie tout seul ~1 minute après chaque commit.
Astuce valable partout : entrez d'abord dans le dossier cible, puis `Add file` → `Upload files`, et glissez les fichiers. Si GitHub affiche « Processing... », rafraîchissez la page.

---

## Étape 1 — Dossier `public/` (7 fichiers)

Le logo est maintenant déployé sur TOUTES les plateformes :

| Fichier | Où il apparaît |
|---|---|
| `logo.svg` | Logo du site (en-tête + pages guides) + onglet du navigateur (favicon moderne) |
| `favicon.ico` | Onglet du navigateur (compatibilité tous navigateurs, favoris) |
| `icon-192.png` | Android / écran d'accueil / web apps |
| `icon-512.png` | Android haute résolution / Google, masks PWA |
| `apple-touch-icon.png` | iPhone / iPad : « Ajouter à l'écran d'accueil » |
| `og-image.png` | Image affichée quand le site (ou un guide) est partagé sur WhatsApp, Facebook, X/Twitter, LinkedIn, Telegram |
| `robots.txt` | Remplace l'ancien — ajoute la ligne `Sitemap:` pour Google |

⚠️ Remplacez bien l'ancien `logo.svg` (même nom → GitHub crée un nouveau commit).

## Étape 2 — Dossier `src/app/` (2 fichiers)

- `layout.tsx` → **remplace** l'ancien (il contient toujours le GA4 + ajoute icônes/images de partage)
- `sitemap.ts` → nouveau : génère automatiquement `https://expat-money-hub.vercel.app/sitemap.xml`

## Étape 3 — Dossier `src/app/guides/[slug]/` (1 fichier, nouveau dossier)

Le dossier `guides/[slug]/` n'existe pas encore dans GitHub :

1. Placez-vous dans `src/app/`
2. `Add file` → **`Create new file`**
3. Dans le champ du nom, tapez exactement : `guides/[slug]/page.tsx`
   (GitHub crée les dossiers automatiquement pendant la frappe)
4. Ouvrez `page.tsx` (fourni) avec un éditeur de texte, copiez TOUT le contenu, collez-le dans GitHub
5. `Commit changes`

## Étape 4 — Dossier `src/components/site/` (2 fichiers)

- `guides.tsx` → **remplace** : les cartes deviennent de vrais liens cliquables
- `app.tsx` → **remplace** : supprime l'ancien routage par #hash (les guides ont maintenant de vraies URL)

---

## Pourquoi ces changements ? (important pour votre SEO)

Avant, vos 6 guides n'existaient que dans une fenêtre interne (`#/guide/...`) — **Google ne les voyait pas**.
Maintenant chaque guide a sa propre URL indexable, par exemple :

```
https://expat-money-hub.vercel.app/guides/us-bank-account-new-arrivals-no-credit-history
```

- `sitemap.xml` liste l'accueil + les 6 guides avec leur date de mise à jour
- Chaque page guide a son propre titre, description et canonical (parfait pour Search Console)

## Vérifications après déploiement (~2 min après le dernier commit)

1. **Logo** : ouvrez le site → nouveau logo globe + flèche dans l'en-tête ; onglet du navigateur = nouvelle icône (videz le cache si besoin : Ctrl+Shift+R)
2. **Pages guides** : cliquez une carte → l'URL devient `/guides/...` (vraie page, plus de fenêtre)
3. **Sitemap** : ouvrez `https://expat-money-hub.vercel.app/sitemap.xml` → liste des 7 URL
4. **Search Console** : menu `Sitemaps` → entrez `sitemap.xml` → `Submit` (statut « Success » sous 1-2 jours)
5. **Partage social** : testez sur https://www.opengraph.xyz — votre image de marque doit apparaître

## Dossier `brand-pack/` (hors GitHub — pour vos comptes sociaux)

| Fichier | Usage |
|---|---|
| `logo-square-1024.png` | Photo de profil : X/Twitter, Facebook, YouTube, TikTok, LinkedIn |
| `banner-x-1500x500.png` | Bannière de profil X/Twitter |
| `logo-horizontal-light.png` / `-dark.png` | Signature d'e-mail, documents, partenaires |
| `logo-horizontal-light.svg` / `-dark.svg` | Version vectorielle (qualité infinie) |
| `logo-icon-512.png` | Avatar rond (LinkedIn, forums) |
| `logo-mark-transparent-512.png` | Fond transparent pour vos montages |
| `og-image-1200x630.png` | Copie de l'image de partage du site |
| `preview-toutes-tailles.png` | Aperçu du logo à toutes les tailles |

## Prochaine étape recommandée

Le PDF **« Expat Money Starter Kit »** (promis au bas des pages) à placer dans `public/` pour téléchargement immédiat après inscription. Dites « go » quand vous voulez que je le crée.
