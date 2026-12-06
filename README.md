# Constellation Scolaire / Curriculum Constellation

Application Web interactive et bilingue (**Français par défaut / Anglais**) permettant d’explorer en famille tout le parcours scolaire québécois, de la **Maternelle (4–5 ans)** jusqu’à la fin du **Cégep au Collège Vanier (`200.B1` Sciences pures et appliquées / Sciences de la santé et de la vie)**, avec des **modules universitaires branchables** :

- **Université McGill** — *B.Sc. Joint Major in Physics and Computer Science* (66 crédits)
- **Université Concordia** — *Joint Major in Mathematics & Statistics and Computer Applications (MACA)* (78 crédits)

## Démarrage rapide avec Pixi

Tout l’environnement (`nodejs`, `vite`, `vue`, `vitest`) est géré par [`pixi.toml`](./pixi.toml) :

```powershell
# Lancer le serveur de développement Vite + Vue 3
pixi run dev

# Vérifier les types Vue/TypeScript et compiler pour la production
pixi run build

# Exécuter la suite de tests d'intégrité du graphe et des traductions
pixi run test
```

## Raccourcis clavier

- `T` : Basculer entre l’**Arbre stellaire** et la **Ligne du temps**
- `L` : Basculer instantanément entre **Français (FR)** et **English (EN)**
- `/` : Rechercher un cours, un code (`SN5`, `203-SN1-RE`, `PHYS 357`, `COMP 367`) ou une ressource (`3Blue1Brown`, `Scale of the Universe`)
- `Échap` : Fermer le panneau latéral ou effacer le tracé lumineux actif
