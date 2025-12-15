# app_streamlit.py - Interface Streamlit pour l'API Bibliothèque
import json
from datetime import datetime, timedelta

import pandas as pd
import plotly.express as px
import requests
import streamlit as st

# Configuration de la page
st.set_page_config(
    page_title="📚 Bibliothèque - Interface Admin",
    page_icon="📚",
    layout="wide",
    initial_sidebar_state="expanded"
)

# URL de base de l'API
API_BASE_URL = "http://localhost:3000"

# Initialiser le session state
if 'token' not in st.session_state:
    st.session_state.token = None
if 'user' not in st.session_state:
    st.session_state.user = None
if 'page' not in st.session_state:
    st.session_state.page = 'login'

class BibliothequeAPI:
    """Classe pour interagir avec l'API Bibliothèque"""
    
    @staticmethod
    def make_request(method, endpoint, data=None, token=None):
        """Faire une requête à l'API"""
        url = f"{API_BASE_URL}{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if token:
            headers['Authorization'] = f'Bearer {token}'
        
        try:
            if method.upper() == 'GET':
                response = requests.get(url, headers=headers, params=data)
            elif method.upper() == 'POST':
                response = requests.post(url, headers=headers, json=data)
            elif method.upper() == 'PUT':
                response = requests.put(url, headers=headers, json=data)
            elif method.upper() == 'DELETE':
                response = requests.delete(url, headers=headers)
            
            return response
        except requests.exceptions.RequestException as e:
            st.error(f"Erreur de connexion à l'API: {e}")
            return None

    @staticmethod
    def register(nom, prenom, email, motDePasse):
        """Inscription"""
        data = {
            'nom': nom,
            'prenom': prenom,
            'email': email,
            'motDePasse': motDePasse
        }
        return BibliothequeAPI.make_request('POST', '/api/auth/register', data)

    @staticmethod
    def login(email, motDePasse):
        """Connexion"""
        data = {
            'email': email,
            'motDePasse': motDePasse
        }
        return BibliothequeAPI.make_request('POST', '/api/auth/login', data)

    @staticmethod
    def get_profile(token):
        """Obtenir le profil utilisateur"""
        return BibliothequeAPI.make_request('GET', '/api/auth/me', token=token)

    @staticmethod
    def get_auteurs(token=None, **params):
        """Obtenir la liste des auteurs"""
        return BibliothequeAPI.make_request('GET', '/api/auteurs', data=params, token=token)

    @staticmethod
    def create_auteur(token, data):
        """Créer un auteur"""
        return BibliothequeAPI.make_request('POST', '/api/auteurs', data, token)

    @staticmethod
    def update_auteur(token, auteur_id, data):
        """Mettre à jour un auteur"""
        return BibliothequeAPI.make_request('PUT', f'/api/auteurs/{auteur_id}', data, token)

    @staticmethod
    def delete_auteur(token, auteur_id):
        """Supprimer un auteur"""
        return BibliothequeAPI.make_request('DELETE', f'/api/auteurs/{auteur_id}', token=token)

    @staticmethod
    def get_livres(token=None, **params):
        """Obtenir la liste des livres"""
        return BibliothequeAPI.make_request('GET', '/api/livres', data=params, token=token)

    @staticmethod
    def create_livre(token, data):
        """Créer un livre"""
        return BibliothequeAPI.make_request('POST', '/api/livres', data, token)

    @staticmethod
    def update_livre(token, livre_id, data):
        """Mettre à jour un livre"""
        return BibliothequeAPI.make_request('PUT', f'/api/livres/{livre_id}', data, token)

    @staticmethod
    def delete_livre(token, livre_id):
        """Supprimer un livre"""
        return BibliothequeAPI.make_request('DELETE', f'/api/livres/{livre_id}', token=token)

    @staticmethod
    def get_emprunts(token, **params):
        """Obtenir la liste des emprunts"""
        return BibliothequeAPI.make_request('GET', '/api/emprunts', data=params, token=token)

    @staticmethod
    def create_emprunt(token, livre_id):
        """Créer un emprunt"""
        data = {'livreId': livre_id}
        return BibliothequeAPI.make_request('POST', '/api/emprunts', data, token)

    @staticmethod
    def retourner_livre(token, emprunt_id):
        """Retourner un livre"""
        return BibliothequeAPI.make_request('PUT', f'/api/emprunts/{emprunt_id}/retour', token=token)

def show_login_page():
    """Afficher la page de connexion/inscription"""
    st.title("📚 Bibliothèque - Connexion")
    
    tab1, tab2 = st.tabs(["Connexion", "Inscription"])
    
    with tab1:
        st.subheader("Connexion")
        with st.form("login_form"):
            email = st.text_input("Email")
            password = st.text_input("Mot de passe", type="password")
            submit = st.form_submit_button("Se connecter")
            
            if submit:
                response = BibliothequeAPI.login(email, password)
                if response and response.status_code == 200:
                    data = response.json()
                    st.session_state.token = data['token']
                    st.session_state.user = data['data']
                    st.session_state.page = 'dashboard'
                    st.success("Connexion réussie!")
                    st.rerun()
                else:
                    st.error("Email ou mot de passe incorrect")
    
    with tab2:
        st.subheader("Inscription")
        with st.form("register_form"):
            nom = st.text_input("Nom")
            prenom = st.text_input("Prénom")
            email_reg = st.text_input("Email", key="email_reg")
            password_reg = st.text_input("Mot de passe", type="password", key="password_reg")
            submit_reg = st.form_submit_button("S'inscrire")
            
            if submit_reg:
                response = BibliothequeAPI.register(nom, prenom, email_reg, password_reg)
                if response and response.status_code == 201:
                    st.success("Inscription réussie! Vous pouvez maintenant vous connecter.")
                else:
                    error_msg = response.json().get('error', 'Erreur lors de l\'inscription') if response else 'Erreur de connexion'
                    st.error(error_msg)

def show_dashboard():
    """Afficher le tableau de bord"""
    st.title(f"📚 Bibliothèque - Bienvenue {st.session_state.user['nom']} {st.session_state.user['prenom']}")
    
    # Sidebar pour navigation
    with st.sidebar:
        st.write(f"👤 **{st.session_state.user['nom']} {st.session_state.user['prenom']}**")
        st.write(f"📧 {st.session_state.user['email']}")
        st.write(f"🔑 Rôle: {st.session_state.user['role']}")
        
        st.divider()
        
        if st.button("📊 Tableau de bord"):
            st.session_state.page = 'dashboard'
            st.rerun()
        if st.button("✍️ Auteurs"):
            st.session_state.page = 'auteurs'
            st.rerun()
        if st.button("📚 Livres"):
            st.session_state.page = 'livres'
            st.rerun()
        if st.button("📖 Mes Emprunts"):
            st.session_state.page = 'emprunts'
            st.rerun()
            
        st.divider()
        
        if st.button("🚪 Déconnexion"):
            st.session_state.token = None
            st.session_state.user = None
            st.session_state.page = 'login'
            st.rerun()
    
    # Contenu principal selon la page
    if st.session_state.page == 'dashboard':
        show_dashboard_content()
    elif st.session_state.page == 'auteurs':
        show_auteurs_page()
    elif st.session_state.page == 'livres':
        show_livres_page()
    elif st.session_state.page == 'emprunts':
        show_emprunts_page()

def show_dashboard_content():
    """Afficher le contenu du tableau de bord"""
    col1, col2, col3, col4 = st.columns(4)
    
    # Récupérer les données
    auteurs_response = BibliothequeAPI.get_auteurs(st.session_state.token)
    livres_response = BibliothequeAPI.get_livres(st.session_state.token)
    emprunts_response = BibliothequeAPI.get_emprunts(st.session_state.token)
    
    # Compter les éléments
    nb_auteurs = len(auteurs_response.json()['data']) if auteurs_response and auteurs_response.status_code == 200 else 0
    nb_livres = len(livres_response.json()['data']) if livres_response and livres_response.status_code == 200 else 0
    nb_emprunts = len(emprunts_response.json()['data']) if emprunts_response and emprunts_response.status_code == 200 else 0
    
    # Métriques
    with col1:
        st.metric("👥 Auteurs", nb_auteurs)
    with col2:
        st.metric("📚 Livres", nb_livres)
    with col3:
        st.metric("📖 Emprunts actifs", nb_emprunts)
    with col4:
        st.metric("📊 Disponibles", nb_livres - nb_emprunts if nb_livres >= nb_emprunts else 0)
    
    # Graphiques
    if livres_response and livres_response.status_code == 200:
        livres_data = livres_response.json()['data']
        if livres_data:
            df_livres = pd.DataFrame(livres_data)
            
            col1, col2 = st.columns(2)
            
            with col1:
                st.subheader("📊 Répartition par genre")
                if 'genre' in df_livres.columns:
                    genre_counts = df_livres['genre'].value_counts()
                    fig = px.pie(values=genre_counts.values, names=genre_counts.index, title="Livres par genre")
                    st.plotly_chart(fig, use_container_width=True)
            
            with col2:
                st.subheader("📈 Livres par année")
                if 'anneePublication' in df_livres.columns:
                    df_livres['anneePublication'] = pd.to_numeric(df_livres['anneePublication'], errors='coerce')
                    year_counts = df_livres['anneePublication'].value_counts().sort_index()
                    fig = px.bar(x=year_counts.index, y=year_counts.values, 
                               title="Publications par année", labels={'x': 'Année', 'y': 'Nombre de livres'})
                    st.plotly_chart(fig, use_container_width=True)

def show_auteurs_page():
    """Afficher la page de gestion des auteurs"""
    st.header("✍️ Gestion des Auteurs")
    
    # Formulaire de recherche
    col1, col2 = st.columns([3, 1])
    with col1:
        search = st.text_input("🔍 Rechercher un auteur", placeholder="Nom ou prénom...")
    with col2:
        nationalite = st.text_input("🌍 Nationalité")
    
    # Récupérer les auteurs
    params = {}
    if search:
        params['search'] = search
    if nationalite:
        params['nationalite'] = nationalite
        
    response = BibliothequeAPI.get_auteurs(st.session_state.token, **params)
    
    # Bouton pour ajouter un auteur (admin uniquement)
    if st.session_state.user['role'] == 'admin':
        if st.button("➕ Ajouter un auteur"):
            show_auteur_form()
    
    # Afficher la liste des auteurs
    if response and response.status_code == 200:
        data = response.json()
        auteurs = data['data']
        
        if auteurs:
            for auteur in auteurs:
                with st.expander(f"👤 {auteur['nom']} {auteur['prenom']}"):
                    col1, col2 = st.columns(2)
                    
                    with col1:
                        st.write(f"**Date de naissance:** {auteur.get('dateNaissance', 'Non renseignée')}")
                        st.write(f"**Nationalité:** {auteur.get('nationalite', 'Non renseignée')}")
                        if auteur.get('biographie'):
                            st.write(f"**Biographie:** {auteur['biographie']}")
                    
                    with col2:
                        # Livres de l'auteur
                        if 'livres' in auteur and auteur['livres']:
                            st.write("**📚 Ses livres:**")
                            for livre in auteur['livres']:
                                st.write(f"- {livre['titre']}")
                        
                        # Actions admin
                        if st.session_state.user['role'] == 'admin':
                            col_edit, col_delete = st.columns(2)
                            with col_edit:
                                if st.button(f"✏️ Modifier", key=f"edit_auteur_{auteur['id']}"):
                                    show_auteur_form(auteur)
                            with col_delete:
                                if st.button(f"🗑️ Supprimer", key=f"delete_auteur_{auteur['id']}"):
                                    if st.session_state.get(f"confirm_delete_auteur_{auteur['id']}", False):
                                        delete_response = BibliothequeAPI.delete_auteur(st.session_state.token, auteur['id'])
                                        if delete_response and delete_response.status_code == 200:
                                            st.success("Auteur supprimé!")
                                            st.rerun()
                                        else:
                                            st.error("Erreur lors de la suppression")
                                    else:
                                        st.warning("Cliquez à nouveau pour confirmer la suppression")
                                        st.session_state[f"confirm_delete_auteur_{auteur['id']}"] = True
        else:
            st.info("Aucun auteur trouvé.")
    else:
        st.error("Erreur lors de la récupération des auteurs")

def show_auteur_form(auteur=None):
    """Afficher le formulaire d'ajout/modification d'auteur"""
    action = "Modifier" if auteur else "Ajouter"
    st.subheader(f"{action} un auteur")
    
    with st.form(f"auteur_form_{action}"):
        nom = st.text_input("Nom", value=auteur['nom'] if auteur else "")
        prenom = st.text_input("Prénom", value=auteur['prenom'] if auteur else "")
        date_naissance = st.date_input("Date de naissance", 
                                     value=datetime.strptime(auteur['dateNaissance'], '%Y-%m-%d').date() if auteur and auteur.get('dateNaissance') else None)
        nationalite = st.text_input("Nationalité", value=auteur.get('nationalite', '') if auteur else "")
        biographie = st.text_area("Biographie", value=auteur.get('biographie', '') if auteur else "")
        
        submit = st.form_submit_button(action)
        
        if submit:
            data = {
                'nom': nom,
                'prenom': prenom,
                'nationalite': nationalite,
                'biographie': biographie
            }
            if date_naissance:
                data['dateNaissance'] = date_naissance.isoformat()
            
            if auteur:
                response = BibliothequeAPI.update_auteur(st.session_state.token, auteur['id'], data)
            else:
                response = BibliothequeAPI.create_auteur(st.session_state.token, data)
            
            if response and response.status_code in [200, 201]:
                st.success(f"Auteur {action.lower()} avec succès!")
                st.rerun()
            else:
                error_msg = response.json().get('error', 'Erreur inconnue') if response else 'Erreur de connexion'
                st.error(f"Erreur: {error_msg}")

def show_livres_page():
    """Afficher la page de gestion des livres"""
    st.header("📚 Gestion des Livres")
    
    # Formulaire de recherche
    col1, col2, col3 = st.columns(3)
    with col1:
        search = st.text_input("🔍 Rechercher un livre", placeholder="Titre ou ISBN...")
    with col2:
        genre = st.selectbox("📖 Genre", 
                           ['', 'Roman', 'Science-Fiction', 'Fantasy', 'Policier', 'Biographie', 'Histoire', 'Science', 'Autre'])
    with col3:
        auteur = st.text_input("👤 Auteur", placeholder="Nom de l'auteur...")
    
    # Récupérer les livres
    params = {}
    if search:
        params['search'] = search
    if genre:
        params['genre'] = genre
    if auteur:
        params['auteur'] = auteur
        
    response = BibliothequeAPI.get_livres(st.session_state.token, **params)
    
    # Bouton pour ajouter un livre (admin uniquement)
    if st.session_state.user['role'] == 'admin':
        if st.button("➕ Ajouter un livre"):
            show_livre_form()
    
    # Afficher la liste des livres
    if response and response.status_code == 200:
        data = response.json()
        livres = data['data']
        
        if livres:
            for livre in livres:
                with st.expander(f"📖 {livre['titre']} ({livre.get('anneePublication', 'Année inconnue')})"):
                    col1, col2 = st.columns(2)
                    
                    with col1:
                        st.write(f"**Auteur:** {livre['auteur']['nom']} {livre['auteur']['prenom']}")
                        st.write(f"**ISBN:** {livre['isbn']}")
                        st.write(f"**Genre:** {livre['genre']}")
                        st.write(f"**Nombre de pages:** {livre.get('nombrePages', 'Non renseigné')}")
                    
                    with col2:
                        st.write(f"**Quantité disponible:** {livre['quantiteDisponible']}")
                        
                        # Bouton d'emprunt
                        if livre['quantiteDisponible'] > 0:
                            if st.button(f"📖 Emprunter", key=f"borrow_{livre['id']}"):
                                emprunt_response = BibliothequeAPI.create_emprunt(st.session_state.token, livre['id'])
                                if emprunt_response and emprunt_response.status_code == 201:
                                    st.success("Livre emprunté avec succès!")
                                    st.rerun()
                                else:
                                    error_msg = emprunt_response.json().get('error', 'Erreur inconnue') if emprunt_response else 'Erreur de connexion'
                                    st.error(f"Erreur: {error_msg}")
                        else:
                            st.warning("Livre non disponible")
                        
                        # Actions admin
                        if st.session_state.user['role'] == 'admin':
                            col_edit, col_delete = st.columns(2)
                            with col_edit:
                                if st.button(f"✏️ Modifier", key=f"edit_livre_{livre['id']}"):
                                    show_livre_form(livre)
                            with col_delete:
                                if st.button(f"🗑️ Supprimer", key=f"delete_livre_{livre['id']}"):
                                    if st.session_state.get(f"confirm_delete_livre_{livre['id']}", False):
                                        delete_response = BibliothequeAPI.delete_livre(st.session_state.token, livre['id'])
                                        if delete_response and delete_response.status_code == 200:
                                            st.success("Livre supprimé!")
                                            st.rerun()
                                        else:
                                            st.error("Erreur lors de la suppression")
                                    else:
                                        st.warning("Cliquez à nouveau pour confirmer la suppression")
                                        st.session_state[f"confirm_delete_livre_{livre['id']}"] = True
        else:
            st.info("Aucun livre trouvé.")
    else:
        st.error("Erreur lors de la récupération des livres")

def show_livre_form(livre=None):
    """Afficher le formulaire d'ajout/modification de livre"""
    action = "Modifier" if livre else "Ajouter"
    st.subheader(f"{action} un livre")
    
    # Récupérer la liste des auteurs pour le selectbox
    auteurs_response = BibliothequeAPI.get_auteurs(st.session_state.token)
    auteurs = []
    if auteurs_response and auteurs_response.status_code == 200:
        auteurs = auteurs_response.json()['data']
    
    with st.form(f"livre_form_{action}"):
        titre = st.text_input("Titre", value=livre['titre'] if livre else "")
        isbn = st.text_input("ISBN (13 chiffres)", value=livre['isbn'] if livre else "")
        
        # Sélection de l'auteur
        auteur_options = [f"{a['nom']} {a['prenom']}" for a in auteurs]
        auteur_ids = [a['id'] for a in auteurs]
        
        if livre and livre.get('auteurId'):
            try:
                default_index = auteur_ids.index(livre['auteurId'])
            except ValueError:
                default_index = 0
        else:
            default_index = 0
            
        if auteur_options:
            selected_auteur = st.selectbox("Auteur", auteur_options, index=default_index)
            auteur_id = auteur_ids[auteur_options.index(selected_auteur)]
        else:
            st.error("Aucun auteur disponible. Veuillez d'abord créer un auteur.")
            return
        
        genre = st.selectbox("Genre", 
                           ['Roman', 'Science-Fiction', 'Fantasy', 'Policier', 'Biographie', 'Histoire', 'Science', 'Autre'],
                           index=['Roman', 'Science-Fiction', 'Fantasy', 'Policier', 'Biographie', 'Histoire', 'Science', 'Autre'].index(livre['genre']) if livre else 0)
        
        annee = st.number_input("Année de publication", min_value=1000, max_value=datetime.now().year, 
                               value=livre.get('anneePublication', datetime.now().year) if livre else datetime.now().year)
        
        pages = st.number_input("Nombre de pages", min_value=1, 
                               value=livre.get('nombrePages', 100) if livre else 100)
        
        quantite = st.number_input("Quantité disponible", min_value=0, 
                                  value=livre.get('quantiteDisponible', 1) if livre else 1)
        
        submit = st.form_submit_button(action)
        
        if submit:
            data = {
                'titre': titre,
                'isbn': isbn,
                'auteurId': auteur_id,
                'genre': genre,
                'anneePublication': annee,
                'nombrePages': pages,
                'quantiteDisponible': quantite
            }
            
            if livre:
                response = BibliothequeAPI.update_livre(st.session_state.token, livre['id'], data)
            else:
                response = BibliothequeAPI.create_livre(st.session_state.token, data)
            
            if response and response.status_code in [200, 201]:
                st.success(f"Livre {action.lower()} avec succès!")
                st.rerun()
            else:
                error_msg = response.json().get('error', 'Erreur inconnue') if response else 'Erreur de connexion'
                st.error(f"Erreur: {error_msg}")

def show_emprunts_page():
    """Afficher la page de gestion des emprunts"""
    st.header("📖 Mes Emprunts")
    
    # Récupérer les emprunts
    response = BibliothequeAPI.get_emprunts(st.session_state.token)
    
    if response and response.status_code == 200:
        data = response.json()
        emprunts = data['data']
        
        if emprunts:
            # Onglets pour emprunts actifs et historique
            tab1, tab2 = st.tabs(["📖 Emprunts actifs", "📚 Historique"])
            
            emprunts_actifs = [e for e in emprunts if e['statut'] == 'emprunte']
            emprunts_rendus = [e for e in emprunts if e['statut'] == 'rendu']
            
            with tab1:
                if emprunts_actifs:
                    for emprunt in emprunts_actifs:
                        livre = emprunt['livre']
                        auteur = livre['auteur']
                        
                        with st.expander(f"📖 {livre['titre']} - {auteur['nom']} {auteur['prenom']}"):
                            col1, col2 = st.columns(2)
                            
                            with col1:
                                st.write(f"**Date d'emprunt:** {datetime.strptime(emprunt['dateEmprunt'], '%Y-%m-%dT%H:%M:%S.%fZ').strftime('%d/%m/%Y')}")
                                st.write(f"**Date de retour prévue:** {datetime.strptime(emprunt['dateRetourPrevue'], '%Y-%m-%dT%H:%M:%S.%fZ').strftime('%d/%m/%Y')}")
                                
                                # Vérifier si en retard
                                date_retour = datetime.strptime(emprunt['dateRetourPrevue'], '%Y-%m-%dT%H:%M:%S.%fZ')
                                if datetime.now() > date_retour:
                                    st.error("⚠️ Livre en retard!")
                            
                            with col2:
                                if st.button(f"📤 Retourner le livre", key=f"return_{emprunt['id']}"):
                                    return_response = BibliothequeAPI.retourner_livre(st.session_state.token, emprunt['id'])
                                    if return_response and return_response.status_code == 200:
                                        st.success("Livre retourné avec succès!")
                                        st.rerun()
                                    else:
                                        st.error("Erreur lors du retour du livre")
                else:
                    st.info("Aucun emprunt actif.")
            
            with tab2:
                if emprunts_rendus:
                    for emprunt in emprunts_rendus:
                        livre = emprunt['livre']
                        auteur = livre['auteur']
                        
                        with st.expander(f"✅ {livre['titre']} - {auteur['nom']} {auteur['prenom']}"):
                            st.write(f"**Date d'emprunt:** {datetime.strptime(emprunt['dateEmprunt'], '%Y-%m-%dT%H:%M:%S.%fZ').strftime('%d/%m/%Y')}")
                            st.write(f"**Date de retour:** {datetime.strptime(emprunt['dateRetourEffective'], '%Y-%m-%dT%H:%M:%S.%fZ').strftime('%d/%m/%Y')}")
                else:
                    st.info("Aucun emprunt dans l'historique.")
        else:
            st.info("Aucun emprunt trouvé.")
    else:
        st.error("Erreur lors de la récupération des emprunts")

def main():
    """Fonction principale"""
    # Vérifier si l'API est accessible
    try:
        response = requests.get(f"{API_BASE_URL}/health", timeout=5)
        if response.status_code != 200:
            st.error(f"⚠️ L'API n'est pas accessible à {API_BASE_URL}")
            st.info("Assurez-vous que le serveur Express.js est démarré sur le port 3000")
            return
    except requests.exceptions.RequestException:
        st.error(f"⚠️ Impossible de se connecter à l'API à {API_BASE_URL}")
        st.info("Assurez-vous que le serveur Express.js est démarré sur le port 3000")
        return
    
    # Navigation principale
    if st.session_state.token is None:
        show_login_page()
    else:
        show_dashboard()

if __name__ == "__main__":
    main()