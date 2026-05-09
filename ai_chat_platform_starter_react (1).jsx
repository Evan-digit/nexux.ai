export default function AIPlatformStarter() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-zinc-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-blue-900/40 bg-black/30 backdrop-blur-xl p-4 flex flex-col">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Nexus</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Petit extraterrestre intelligent venu du futur
          </p>

          <div className="mt-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-3">
            <p className="text-cyan-300 text-sm">
              Nexus mémorise le prénom du client pour une expérience personnalisée 👽
            </p>
          </div>
        </div>

        <button className="mt-6 bg-white text-black rounded-xl py-3 font-medium hover:opacity-90 transition">
          + Nouvelle discussion
        </button>

        <div className="mt-8 space-y-3 overflow-y-auto">
          {[1, 2, 3, 4].map((chat) => (
            <div
              key={chat}
              className="p-3 rounded-xl bg-blue-950/40 hover:bg-blue-900/40 border border-blue-800/30 cursor-pointer transition"
            >
              <p className="font-medium">Conversation {chat}</p>
              <p className="text-xs text-zinc-400 truncate">
                Discussion sauvegardée...
              </p>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">
              U
            </div>
            <div>
              <p className="font-medium">Alex</p>
              <p className="text-xs text-zinc-400">Compte connecté</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-zinc-800 p-5 flex items-center justify-between bg-zinc-950">
          <div>
            <h2 className="text-xl font-semibold">Nexus Chat</h2>
            <p className="text-sm text-zinc-400">
              Extraterrestre IA intelligent et créatif
            </p>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
              Paramètres
            </button>
            <button className="px-4 py-2 rounded-xl bg-white text-black font-medium hover:opacity-90 transition">
              Upgrade
            </button>
          </div>
        </header>

        {/* Messages */}
        <section className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/30">
              👽
            </div>

            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/20 border border-cyan-500/20 rounded-[28px] p-5 max-w-3xl shadow-2xl backdrop-blur-xl">
              <p className="leading-7 text-zinc-100">
                Salut Alex 👽✨ Je suis Nexus, ton expert IA en création et vente de produits digitaux.
                <br />
                Ma mission est de transformer la passion des utilisateurs en business digital rentable grâce à l’intelligence artificielle, l’analyse du marché et les tendances internet. Une fois le produit choisi par le client, je peux automatiquement le construire de A à Z. Nexus accompagne également l’utilisateur dans toute la partie vente et business : il recommande les meilleures plateformes pour vendre le produit digital (Gumroad, Shopify, Etsy, Kajabi, Stan Store, Systeme.io, Beacons.ai, etc.) et explique étape par étape comment les utiliser, configurer les paiements, attirer des clients et automatiser les ventes.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start justify-end">
            <div className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white rounded-[28px] p-5 max-w-2xl shadow-2xl">
              <p>
                Ma passion est le fitness et la motivation.
              </p>
            </div>

            <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center font-bold">
              U
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/30">
              👽
            </div>

            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/20 border border-cyan-500/20 rounded-[28px] p-5 max-w-3xl shadow-2xl backdrop-blur-xl">
              <p className="leading-7 text-zinc-100">
                Excellent choix 👽🔥 Après analyse des tendances internet et du marché digital, voici plusieurs idées de produits rentables pour toi :
              </p>

              <ul className="mt-4 space-y-2 text-zinc-300 list-disc pl-6">
                <li>Ebook premium fitness & discipline</li>
                <li>Formation vidéo motivation & mindset</li>
                <li>Programme sportif personnalisé IA</li>
                <li>Coaching digital automatisé</li>
                <li>Pack de routines et nutrition</li>
                <li>Analyse des tendances internet en temps réel 🌍</li>
                <li>Recherche automatique de niches rentables 🔎</li>
                <li>Création de branding et marketing IA 🎨</li>
                <li>Création de pages de vente et contenu viral ✨</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Input */}
        <footer className="border-t border-zinc-800 p-5 bg-zinc-950">
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/40 border border-cyan-500/20 rounded-[30px] p-3 flex items-end gap-3 shadow-2xl backdrop-blur-xl">
              <textarea
                placeholder="Parler avec Nexus... 👽"
                className="flex-1 bg-transparent outline-none resize-none min-h-[60px] text-white placeholder:text-zinc-500"
              />

              <button className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-5 py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-xl">
                Envoyer
              </button>
            </div>

            <p className="text-center text-xs text-zinc-500 mt-3">
              Nexus peut faire des erreurs. Vérifiez les informations importantes.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

/*
====================================================
PLAN DU PROJET
====================================================

STACK CONSEILLÉE :
- Frontend : Next.js + TailwindCSS
- Backend : Node.js / Express
- IA : OpenAI API ou modèle local
- Base de données : PostgreSQL
- Auth : Clerk / Firebase / Auth.js
- Gestion du prénom utilisateur
- Sessions utilisateur sécurisées
- Paiement : Stripe
- Hébergement : Vercel

====================================================
FONCTIONNALITÉS PRINCIPALES

====================================================
VISION DU PROJET
====================================================

Nexus est une intelligence artificielle entrepreneuriale spécialisée dans la création, la construction et la vente de produits digitaux.

L’objectif de Nexus est d’accompagner un utilisateur de A à Z :

1. Trouver une passion rentable
2. Analyser le marché
3. Créer un produit digital
4. Construire le branding
5. Générer les visuels
6. Créer les pages de vente
7. Trouver où vendre le produit
8. Expliquer les plateformes
9. Générer une stratégie marketing
10. Accompagner jusqu’aux premières ventes

====================================================

- Authentification
- Sauvegarde des chats
- Génération d'images IA
- Génération automatique de logos
- Recherche internet en temps réel
- Analyse TikTok / Instagram / YouTube
- Analyse des tendances digitales
- Détection de niches virales
- Upload de fichiers
- Réponses vocales
- Streaming temps réel
- Multi modèles IA
- Système premium
- Création automatique de produits digitaux
- Génération de stratégies marketing
- Génération de scripts TikTok/Reels
- Analyse concurrentielle intelligente
- Génération de tunnels de vente
- Agents IA
- Assistant branding
- Assistant copywriting
- Assistant marketing
- Assistant recherche de tendances
- Assistant création visuelle
- Mémoire utilisateur
- Personnalisation avec prénom utilisateur
- Mémoire IA avancée
- Personnalités IA
- Application mobile
- Dashboard business intelligent
- Statistiques de ventes
- Tableau de bord client
- Authentification utilisateur (inscription / connexion)
- Profil utilisateur personnalisé
- Historique des produits créés
- Sauvegarde cloud des projets

====================================================
API OPENAI

====================================================
BACKEND SAAS COMPLET (NEXUS)
====================================================

Voici la version complète pour transformer Nexus en SaaS fonctionnel.

----------------------------------------------------
1. ARCHITECTURE GLOBALE
----------------------------------------------------

Frontend (Next.js)
- Chat interface Nexus
- Dashboard utilisateur
- Pages produit

Backend (Next.js API routes)
- /api/chat → cerveau Nexus
- /api/product → génération produit digital
- /api/market → analyse marché
- /api/stripe → abonnements

Database (Supabase)
- users
- projects
- products
- conversations

Auth (Clerk)
- signup / login
- gestion prénom utilisateur

Paiement (Stripe)
- abonnement free / pro
- accès fonctionnalités avancées

----------------------------------------------------
2. BASE DE DONNÉES SUPABASE
----------------------------------------------------

TABLE users:
- id
- email
- first_name
- created_at

TABLE products:
- id
- user_id
- title
- type (ebook, coaching, etc)
- content
- price
- status

TABLE projects:
- id
- user_id
- passion
- idea_selected
- status

----------------------------------------------------
3. FLOW NEXUS (LOGIQUE IA)
----------------------------------------------------

1. User connecté
2. Nexus demande passion
3. Analyse IA + internet
4. Génération idées produits
5. User choisit
6. Nexus génère produit complet :
   - contenu
   - branding
   - visuels
   - page de vente
7. Nexus propose plateformes :
   - Gumroad
   - Shopify
   - Etsy
   - Beacons.ai
   - Stan Store
   - Systeme.io
8. Guide complet vente

----------------------------------------------------
4. API ROUTE IA (/api/chat)
----------------------------------------------------

export async function POST(req) {
  const { message, user } = await req.json()

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: `Tu es Nexus, une IA SaaS qui crée des business digitaux complets. Utilisateur: ${user.first_name}`
        },
        {
          role: "user",
          content: message
        }
      ]
    })
  })

  const data = await response.json()

  return Response.json(data)
}

----------------------------------------------------
5. AUTHENTIFICATION (CLERK)
----------------------------------------------------

- Login / signup automatique
- Récupération prénom
- Session persistante

Exemple :
const { user } = useUser()
const firstName = user?.firstName

----------------------------------------------------
6. STRIPE (ABONNEMENT)
----------------------------------------------------

Plans :
- Free (limité)
- Pro (accès Nexus complet)

Fonction :
- unlock génération produit
- unlock analyse marché
- unlock automatisation ventes

----------------------------------------------------
7. DÉPLOIEMENT (100% PRODUCTION)
----------------------------------------------------

1. Push GitHub
2. Connect Vercel
3. Ajouter variables env :
   - OPENAI_API_KEY
   - SUPABASE_URL
   - SUPABASE_KEY
   - STRIPE_SECRET
   - CLERK_KEY
4. Deploy 🚀

----------------------------------------------------
8. VERSION SaaS FINALE
----------------------------------------------------

Nexus devient :
- IA entrepreneuriale autonome
- création de business automatisée
- génération produit + vente
- accompagnement utilisateur complet
- système d’abonnement
- plateforme scalable SaaS

==================================================== (EXEMPLE)
====================================================

const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
  body: JSON.stringify({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: "Bonjour"
      }
    ]
  })
})

const data = await response.json()
console.log(data)

====================================================
*/
