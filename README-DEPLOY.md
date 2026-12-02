# Mise en ligne sur Vercel — Expat Money Hub

Guide pas à pas pour mettre le site en ligne **gratuitement** sur Vercel (offre Hobby),
puis activer les revenus affiliés. Durée totale : ~20 minutes.

---

## 1. Mettre le site en ligne (gratuit)

### Méthode recommandée : GitHub + upload web (aucune commande à taper)

1. Ouvrez https://github.com/new → créez un dépôt (privé suffit), par exemple
   `expat-money-hub`. Ne cochez rien d'autre, cliquez **Create repository**.
2. Décompressez le fichier `expat-money-hub-site.zip` sur votre ordinateur.
3. Dans votre nouveau dépôt GitHub, cliquez **« upload an existing file »**
   (ou **Add file → Upload files**).
4. **Glissez le CONTENU du dossier décompressé** (les fichiers et dossiers
   `package.json`, `src`, `public`, `prisma`, etc. — PAS le dossier parent).
5. Vérifiez avant de valider : la liste des fichiers doit montrer
   `package.json`, `next.config.ts`, `src/`, `public/`, `prisma/` **à la racine**,
   pas enveloppés dans un sous-dossier.
6. Cliquez **Commit changes**.

### Import dans Vercel

7. Sur https://vercel.com → **Add New → Project** → sélectionnez le dépôt.
8. Dans **Framework Preset**, Vercel doit afficher **Next.js** automatiquement.
   - ✅ « Next.js » → laissez tout par défaut (Build and Output Settings ne se
     touche PAS), cliquez **Deploy**.
   - ❌ « Other » → vos fichiers ne sont pas à la racine du dépôt (voir
     Dépannage ci-dessous). Corrigez d'abord, n'appuyez pas sur Deploy.
9. ~2 minutes plus tard, votre site est en ligne sur
   `https://NOM-DU-PROJET.vercel.app` (gratuit, HTTPS inclus).

> 💡 Astuce : sur l'écran d'import, le **Project Name** devient votre adresse.
> Préférez un nom propre (ex. `expat-money-hub`) à un nom aléatoire.

> ⚠️ Avant de partager le site, faites le point 3 ci-dessous (liens affiliés).

## 2. Dépannage (les 3 blocages classiques)

| Symptôme | Cause | Solution |
|---|---|---|
| Framework Preset = **Other** | `package.json` n'est pas à la racine du dépôt (le dossier entier a été glissé au lieu de son contenu, ou le dépôt est vide) | Ouvrez `github.com/VOTRE-COMPTE/VOTRE-DEPOT` : si vous voyez un seul dossier ou rien → supprimez le contenu et re-uploadez le CONTENU du zip |
| Le bouton Deploy tourne sans fin ou échoue | Dépôt vide ou mauvais preset | Corrigez d'abord la racine du dépôt, puis relancez le Deploy |
| Le site déploie mais une page d'erreur apparaît | Regardez **Build Logs** (Deployments → dernier déploiement → Building) | Faites une capture du message d'erreur et envoyez-la |

**Test rapide après upload** : votre dépôt GitHub doit ressembler à ceci
(niveaux de fichiers, pas de dossier parent) :

```
mon-depot/
├── package.json        ← doit être visible dès la page d'accueil du dépôt
├── next.config.ts
├── bun.lock
├── prisma/
├── public/
└── src/
```

## 3. Base de données : ce qui change sur Vercel

Le formulaire email utilise SQLite. Sur Vercel, le site crée automatiquement sa
base dans `/tmp` : **le formulaire fonctionne** pour vos visiteurs, mais les
emails ne sont pas conservés durablement (stockage éphémère entre redémarrages).
C'est parfait pour la mise en ligne v1.

Deux options gratuites quand vous voulez une vraie collecte :

- **Option simple (recommandée au début)** : remplacez le formulaire par Tally.so
  ou Formspree (plan gratuit, ~100 soumissions/mois). Aucun code à maintenir.
- **Option sérieuse (quand le trafic suit)** : base Vercel Postgres (gratuit),
  `provider = "postgresql"` dans `prisma/schema.prisma`, puis redéploiement.

Le calculateur de frais, lui, est **100 % côté client** : il fonctionne
parfaitement partout, sans base de données.

## 4. Activer les liens affiliés (sinon : zéro revenu)

Les liens pointent actuellement vers les sites officiels avec des marqueurs
`YOUR_..._ID`. À remplacer dans `src/lib/data/affiliates.ts` :

| Partenaire | Programme | Où postuler | Commission indicative* |
|---|---|---|---|
| Wise | Wise Partners | wise.com (lien « Partners ») | ~£10–50 / client actif |
| Revolut | Revolut Affiliate | network de votre choix (CJ, Impact…) | jusqu'à ~£500 / client activé |
| eToro | via FlexOffers ou CJ | flexoffers.com / cj.com | CPA jusqu'à ~$250 ou rev-share |
| M1 Finance | via FlexOffers / CJ | idem | CPA variable |
| SoFi | SoFi Affiliate | sofi.com/referrals ou CJ | bonus par produit activé |

*Montants publicitaires constatés à la date du plan — vérifiez les barèmes réels
sur chaque plateforme au moment de votre inscription.

Ensuite : remplacez les `YOUR_XXX_ID`, poussez (`git push` ou nouvel upload),
Vercel redéploie tout seul.

## 5. SEO de démarrage (Semaine 1-2 du plan)

- [ ] Google Search Console : ajoutez la propriété `https://VOTRE-NOM.vercel.app`,
      soumettez le sitemap (`https://VOTRE-NOM.vercel.app/sitemap.xml` — à activer
      en ajoutant `app/sitemap.ts` quand vous ajoutez de vraies routes).
- [ ] Installez un analytics léger : Vercel Analytics (gratuit) ou Plausible.
- [ ] Remplacez `SITE.author` dans `src/lib/data/site.ts` par votre vrai nom
      (E-E-A-T : Google valorise un auteur identifiable).
- [ ] Renommez le site si « Expat Money Hub » ne vous convient pas (ex. GeniMoney) —
      tout est centralisé dans `src/lib/data/site.ts`.

## 6. Le nom de domaine : gratuit maintenant, 10 €/an dès que ça rapporte

Vous avez raison de commencer à coût zéro : `vercel.app` suffit pour les premières
semaines. **Mais** pour un blog affilié SEO, le domaine est LE premier achat rentable :

1. Achetez `expatmoneyhub.com` (~10 €/an chez Cloudflare ou Namecheap — au prix cost).
2. Vercel → votre projet → **Settings → Domains → Add** → suivez les DNS indiqués.
3. L'HTTPS est automatique, et Vercel redirige l'ancienne URL `.vercel.app` vers le
   nouveau domaine (redirection 301, le SEO suit).

Recommandation du plan : domaine au plus tard fin de M1, dès les 2-3 premiers
articles — c'est l'unique dépense tant que le budget est < 100 €.

## 7. Ajouter un article

Les articles vivent dans `src/lib/data/articles.ts` (tableau `ARTICLES`).
Copiez un bloc existant, changez slug/titre/blocs — le site crée automatiquement
la carte du guide et la page de lecture. Poussez sur GitHub → Vercel redéploie.
