# Guía: React + TypeScript + pnpm en Windows con WSL

## 1. Instalar WSL en Windows

### Paso 1: Abrir PowerShell como Administrador
Presiona `Win + X` y selecciona **Windows PowerShell (Admin)**

### Paso 2: Instalar WSL
```powershell
wsl --install
```
Reinicia tu computadora.

### Paso 3: Verificar la Instalación
```powershell
wsl --list --verbose
```

![WSL Verify](./public/img/WSL.png)

---

## 2. Instalar fish, nvm, Node.js y pnpm en WSL

### Paso 1: Abrir Ubuntu en WSL
```powershell
wsl
```

### Paso 2: Instalar fish
```bash
sudo apt install fish
```

### Paso 3: Instalar nvm
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
```

### Paso 4: Instalar Node.js (versión LTS)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Paso 5: Instalar pnpm
```bash
npm install -g pnpm
```

### Verificar instalación:
```bash
pwd
fish -v
nvm -v
node -v
npm -v
pnpm -v
```

![Node Install](./public/img/verificar.png)

---

## 3. Clonar el Repositorio

```bash
git clone https://github.com/AdanCR1/practica-1.git
cd practica-1
```

---

## 4. Instalar Dependencias

```bash
pnpm install
```

---

## 5. Ejecutar en Modo Desarrollo (DEV)

```bash
pnpm run dev
```

La aplicación estará disponible en `http://localhost:5173`

![Dev Mode](./public/img/dev.png)

---


## Stack Utilizado

- **React 18** - Librería UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool rápido
- **pnpm** - Package manager eficiente
- **GSAP & Three.js** - Animaciones y gráficos 3D

---

## Comandos Rápidos

| Comando | Descripción |
|---------|------------|
| `pnpm install` | Instalar dependencias |
| `pnpm run dev` | Iniciar servidor de desarrollo |
| `pnpm run build` | Compilar para producción |
| `pnpm run preview` | Previsualizar build localmente |
| `pnpm run lint` | Verificar código con ESLint |

---

**¡GRACIAS! :)**
