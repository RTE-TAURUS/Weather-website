# How to Run the Weather Website in VS Code

Follow these step-by-step instructions to run the weather website in Visual Studio Code:

## Step 1: Open the Project in VS Code

1. Open Visual Studio Code
2. Click **File** → **Open Folder** (or press `Ctrl+K Ctrl+O`)
3. Navigate to the `weather-website` folder
4. Click **Select Folder**

## Step 2: Set Up Python Virtual Environment

1. Open the terminal in VS Code:
   - Press `` Ctrl+` `` (backtick) or
   - Go to **Terminal** → **New Terminal**

2. Create a virtual environment:
   ```powershell
   python -m venv venv
   ```

3. Activate the virtual environment:
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
   
   If you get an execution policy error, run this first:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

4. You should see `(venv)` at the beginning of your terminal prompt

## Step 3: Install Dependencies

With the virtual environment activated, install the required packages:

```powershell
pip install -r requirements.txt
```

## Step 4: Get and Configure API Key

1. **Get a free API key:**
   - Visit [https://openweathermap.org/api](https://openweathermap.org/api)
   - Sign up for a free account (it's free!)
   - Go to your API keys section
   - Copy your API key

2. **Create `.env` file:**
   - In VS Code, right-click on the project root
   - Select **New File**
   - Name it `.env` (make sure it starts with a dot)
   - Add this line (replace with your actual API key):
     ```
     WEATHER_API_KEY=your_actual_api_key_here
     ```

## Step 5: Run the Application

### Option A: Using VS Code's Run Button (Recommended)

1. Open `app.py` in the editor
2. Click the **Run and Debug** icon in the left sidebar (or press `Ctrl+Shift+D`)
3. Select **"Python: Flask"** from the dropdown at the top
4. Click the green play button (▶️) or press `F5`

### Option B: Using the Terminal

1. Make sure your virtual environment is activated (you should see `(venv)` in the terminal)
2. Run:
   ```powershell
   python app.py
   ```

### Option C: Using Flask Command

1. With virtual environment activated:
   ```powershell
   flask run
   ```

## Step 6: Open in Browser

Once the server is running, you'll see output like:
```
 * Running on http://127.0.0.1:5000
```

1. Click the URL in the terminal, or
2. Open your browser and go to: `http://localhost:5000`

## Troubleshooting

### If you see "Module not found" errors:
- Make sure the virtual environment is activated
- Reinstall dependencies: `pip install -r requirements.txt`

### If you see API key errors:
- Check that your `.env` file exists in the project root
- Verify the API key is correct (no extra spaces)
- Make sure `python-dotenv` is installed

### If port 5000 is already in use:
- Change the port in `app.py`:
  ```python
  app.run(debug=True, host='0.0.0.0', port=5001)
  ```

### To stop the server:
- Press `Ctrl+C` in the terminal

## Quick Start Checklist

- [ ] Project opened in VS Code
- [ ] Virtual environment created and activated
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] `.env` file created with API key
- [ ] Server running (press F5 or run `python app.py`)
- [ ] Browser opened to `http://localhost:5000`

Enjoy your weather website! 🌤️

