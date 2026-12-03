<div align="center">

# 🚘 Contactless Smart Toll Collection & High-Speed ANPR System

### Patented ESP32 BLE 50m RSSI Radar · Raspberry Pi Toll Plaza Brain · YOLOv8s + EasyOCR ANPR · Node.js Cloud API · React Admin Dashboard

[![Patent](https://img.shields.io/badge/Indian_Patent_Published-52%2F2025_(App._202511110608)-8A2BE2?style=for-the-badge)](./Patent%20Application.jpeg)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](./LICENSE)
[![Speed Tested](https://img.shields.io/badge/Field_Tested-50_Cars_%40_80_km%2Fh-success?style=for-the-badge)](#-field-trial--high-speed-validation)
[![YOLOv8s](https://img.shields.io/badge/YOLOv8s_mAP%4050-95.19%25-00B4D8?style=for-the-badge)](#-anpr-computer-vision-pipeline-yolov8s--easyocr)

[![ESP32](https://img.shields.io/badge/ESP32-BLE_Transponder-E7352C?style=flat-square&logo=espressif&logoColor=white)](#-hardware-prototype--50m-ble-rssi-radar)
[![Raspberry Pi](https://img.shields.io/badge/Raspberry_Pi-Toll_Plaza_Brain-A22846?style=flat-square&logo=raspberrypi&logoColor=white)](#-hardware-prototype--50m-ble-rssi-radar)
[![Python](https://img.shields.io/badge/Python-YOLOv8_%2B_EasyOCR_%2B_Streamlit-3776AB?style=flat-square&logo=python&logoColor=white)](#-anpr-computer-vision-pipeline-yolov8s--easyocr)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=flat-square&logo=nodedotjs&logoColor=white)](#-cloud-backend--5-step-toll-decision-engine)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_ODM-47A248?style=flat-square&logo=mongodb&logoColor=white)](#-cloud-backend--5-step-toll-decision-engine)
[![React](https://img.shields.io/badge/React_19-Vite_%2B_Tailwind_v4-61DAFB?style=flat-square&logo=react&logoColor=black)](#-toll-plaza-admin-dashboard)

<p>
  <a href="https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/">🎥 <strong>Watch Live Hardware Demo Video</strong></a> •
  <a href="#-patented-technology--intellectual-property">📜 Patent Proof</a> •
  <a href="#-system-architecture">🏗️ Architecture</a> •
  <a href="#-anpr-computer-vision-pipeline-yolov8s--easyocr">🤖 YOLOv8 ANPR</a> •
  <a href="#-cloud-backend--5-step-toll-decision-engine">⚙️ Cloud API</a> •
  <a href="./BharatInnovators_PPT.pdf">📊 Hackathon Deck (PDF)</a>
</p>

</div>

---

## 🌟 Executive Overview

**Contactless Toll Collection System Using ESP32 Authentication and ANPR Verification** is a **patented, queue-less intelligent highway tolling and traffic enforcement platform** engineered by **Mohit Dutta** at Chandigarh University.

Traditional barrier toll plazas and passive RFID (FASTag) lanes fail under real-world highway conditions—suffering from **windshield tint interference, line-of-sight dropouts, adjacent-lane misreads, toll congestion, and zero visual backup**. This project eliminates toll queues by fusing two independent, synchronized verification layers:

1. **📡 ESP32 BLE + Raspberry Pi 50 m RSSI Radar ("Toll Plaza Brain"):** Every vehicle carries an active **ESP32 Bluetooth Low Energy (BLE)** node. At the toll gantry, **two prototype ESP32 receivers** feed live BLE telemetry to a **Raspberry Pi**, which executes custom **Bluetooth RSSI signal-strength radar filtering** to lock exclusively onto vehicles within a **50-meter** capture zone.
2. **📸 YOLOv8s + EasyOCR High-Speed ANPR:** A custom-trained **YOLOv8s** license-plate detector (**95.19% peak mAP@50**) paired with **EasyOCR** and perceptual-hash / IoU deduplication (`PlateTracker`) performs live visual number-plate recognition—providing cryptographic-grade cross-verification, unregistered-vehicle capture, and automated **overspeeding E-Challans**.

> [!TIP]
> **🎥 Live Prototype Demonstration:** Watch the working hardware + AI prototype in action on LinkedIn → [**Live ANPR & ESP32 BLE Toll System Demo Video**](https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/)

---

## 🏆 Field Trial & High-Speed Validation

| Benchmark Metric | Validated Result |
| :--- | :--- |
| **Prototype Hardware Setup** | **2× ESP32 receiver nodes** + **Raspberry Pi Toll Plaza Brain** + per-vehicle **ESP32 BLE module** |
| **Vehicle Fleet Tested** | **50 vehicles** tested in real-world prototype trials |
| **Maximum Capture Speed** | **80 km/h** — live BLE signal lock + ANPR capture without stopping |
| **BLE Radar Detection Radius** | **50 meters** (RSSI signal-strength range filtering on Raspberry Pi) |
| **YOLOv8s Plate Detection** | **95.19% peak mAP@50** (Epoch 95) · **94.02% mAP@50 / 94.00% Recall** (Epoch 140) |
| **Hometown Toll Exemption** | Automatic **20 km** geodesic exemption via Haversine coordinates |

---

## 📜 Patented Technology & Intellectual Property

This system is formally filed and published as an Indian Patent under **Intellectual Property India (inPASS)**:

| Patent Field | Official Record Details |
| :--- | :--- |
| **Invention Title** | **CONTACTLESS TOLL COLLECTION SYSTEM USING ESP32 AUTHENTICATION AND ANPR VERIFICATION** |
| **Application Number** | `202511110608` |
| **Application Filing Date** | `12/11/2025` |
| **Publication Number** | `52/2025` (`INA`) |
| **Publication Date** | `26/12/2025` |
| **Field of Invention** | `ELECTRONICS` |
| **IPC Classification** | `G08G 1/017` · `H04N 21/8352` · `B60R 25/24` · `B62D 41/00` · `E06B 1/36` |
| **Inventors** | **Mohit Dutta**, **Sachin Chawla** (Department of Computer Applications, Chandigarh University, Mohali, Punjab – 140413, India) |
| **Applicant** | **Chandigarh University** |

<p align="center">
  <img src="./Patent%20Application.jpeg" alt="Official Indian Patent Publication Record 52/2025 - Application 202511110608" width="90%" />
  <br />
  <em>Official Indian Patent Advanced Search System (inPASS) publication proof for Application No. 202511110608.</em>
</p>

---

## 🚦 Why BLE ESP32 + ANPR Beats Legacy RFID / FASTag

As detailed in the [**Bharat Innovators Hackathon Deck**](./BharatInnovators_PPT.pdf), India's conventional toll infrastructure faces severe operational and environmental bottlenecks:
- **High Manpower & Plaza Overhead:** Traditional plazas require **30–40 staff per shift** (~₹1.8 Cr/year/toll manpower), **₹2–3 Cr** initial booth/barrier CAPEX, and **₹50–60 lakh/year** maintenance.
- **Revenue Leakage & Congestion:** Cash handling and manual errors cause **10–15% revenue leakage**, while toll queues cost **₹1,44,000 Cr annually** in wasted fuel and lost productivity (NITI Aayog, 2023) and emit **~12 million tons of CO₂/year** from idling vehicles.
- **Passive RFID Fragility:** Windshield tint, sticker damage, glare, and short-range backscatter frequently trigger false failures and boom-barrier backups.

<p align="center">
  <img src="./RFID%20VS%20BLUESP32.jpg" alt="Comparison between traditional passive RFID barrier tolling and our active ESP32 BLE contactless tolling" width="92%" />
  <br />
  <em>Passive RFID line-of-sight toll barriers (left) vs. active ESP32 BLE multi-lane contactless gantry transactions (right).</em>
</p>

| Feature | Legacy Passive RFID (FASTag) | Our Patented ESP32 BLE + ANPR System |
| :--- | :--- | :--- |
| **Communication** | Passive RFID sticker (line-of-sight dependent) | Active **ESP32 BLE** beacon + **dual ESP32** receivers |
| **Range Filtering** | Fixed short-range reader cone | **50 m RSSI Radar** code on **Raspberry Pi** eliminates far/adjacent noise |
| **High-Speed Capture** | Requires deceleration & boom barriers | Free-flow capture verified at **80 km/h** across **50 cars** |
| **Visual Verification** | Often separate manual CCTV audit | Built-in **YOLOv8s + EasyOCR** automated plate match |
| **Enforcement & Exemptions** | Manual challan / helpline exemptions | Automated **E-Challan** + **20 km Haversine** hometown exemption |

---

## 🏗️ System Architecture

### Real-World Highway Deployment Scenario

<p align="center">
  <img src="./Infographic_Daigram.jpg" alt="Real-life highway architecture showing 80 km/h zone, ANPR camera, ESP32 BLE gantry, and automated E-Challan" width="90%" />
  <br />
  <em>End-to-end highway scenario: 80 km/h corridor, ANPR camera capture, ESP32 BLE gantry exchange, cloud transfer, and automatic E-Challan enforcement.</em>
</p>

### End-to-End Hardware, AI & Cloud Data Flow

```mermaid
flowchart LR
    subgraph Vehicle ["🚗 Approaching Vehicle (Up to 80 km/h)"]
        V1["In-Vehicle ESP32 BLE Beacon<br/>(Broadcasts tagId)"]
        V2["License Plate<br/>(Visual Identifier)"]
    end

    subgraph Edge ["🍓 Toll Plaza Edge (Raspberry Pi Brain)"]
        E1["2× Prototype ESP32 Receivers"]
        E2["Bluetooth RSSI Radar Filter<br/>(Locks Vehicles ≤ 50 m)"]
        E3["YOLOv8s + EasyOCR ANPR<br/>(PlateTracker Deduplication)"]
        V1 -->|BLE Signal| E1 --> E2
        V2 -->|Live Camera Feed| E3
    end

    subgraph Cloud ["☁️ Cloud Server (Node.js + Express 5 + MongoDB)"]
        C1["POST /api/toll/process<br/>5-Step Decision Engine"]
        C2["Haversine Check<br/>(≤ 20 km Hometown Exempt)"]
        C3["Wallet Deduction / E-Challan Log"]
        E2 -->|tagId + boothId| C1
        E3 -->|plateNumber Verification| C1
        C1 --> C2 --> C3
    end

    subgraph UI ["🖥️ Operator & Enforcement"]
        U1["React 19 Admin Dashboard<br/>(Vehicles · Booths · IoT · Disputes)"]
        U2["Streamlit ANPR Web UI<br/>(CSV / JSON / Cropped Audit)"]
        C3 --> U1
        E3 --> U2
    end
```

---

## 🔩 Hardware Prototype & 50m BLE RSSI Radar

The physical edge architecture splits responsibilities cleanly to guarantee sub-second detection at highway speeds:

- **On-Board Vehicle Unit (ESP32 BLE Node):** Each participating car carries a dedicated ESP32 configured as a low-power Bluetooth broadcaster emitting its unique `tagId`.
- **Dual Gantry ESP32 Receivers:** Two ESP32 receivers deployed at the toll prototype continuously scan incoming BLE advertisements and measure **Received Signal Strength Indicator (RSSI)** values in real time.
- **Raspberry Pi — Toll Plaza Brain:** Connected directly to the prototype ESP32 receivers, the Raspberry Pi executes **RSSI-based distance/radar filtering** so that only vehicles entering the calibrated **50-meter** zone trigger toll authentication and camera capture—ignoring parked or distant vehicles.
- **50-Vehicle / 80 km/h Trial Outcome:** Across field testing with **50 vehicles**, the dual-ESP32 + Raspberry Pi radar pipeline reliably captured vehicles crossing at **80 km/h** without requiring lane stops or barrier drops.

---

## 🤖 ANPR Computer Vision Pipeline (YOLOv8s + EasyOCR)

Located in [`python/`](./python/) and [`Newtrainedmodel/`](./Newtrainedmodel/), the visual recognition subsystem provides real-time license-plate detection, optical character recognition, and multi-frame tracking.

### 1. Dataset & Training Pipeline
- **Dataset Preparation ([`python/preprocessing.ipynb`](./python/preprocessing.ipynb)):**
  - Custom annotated vehicle dataset (`310` images / `370` label files in [`Dataset/car-number-plate/`](./Dataset/car-number-plate/); `304` matched pairs reported during preprocessing, with split directories `train: 219`, `valid: 29`, `test: 70`) for single-class `NumberPlate` detection. Run `preprocessing.ipynb` to regenerate the split `datasets/` folder before training.
- **YOLOv8s Model Training ([`python/training.ipynb`](./python/training.ipynb) & [`args.yaml`](./Newtrainedmodel/number_plate_model/args.yaml)):**
  - Base weights: `yolov8s.pt` (`Ultralytics 8.3.174`, `PyTorch 2.6.0+cu124`)
  - Hyperparameters: `epochs=140`, `imgsz=640`, `batch=16`, AMP enabled, trained on **Tesla T4 GPU** in `1,182.28 s` (~19.7 min)
  - Trained model weights preserved at [`Newtrainedmodel/number_plate_model/weights/best.pt`](./Newtrainedmodel/number_plate_model/weights/best.pt) (`21.49 MB`).

### 2. Verified Model Performance ([`results.csv`](./Newtrainedmodel/number_plate_model/results.csv))

| Checkpoint | Epoch | Precision | Recall | mAP@50 | mAP@50-95 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Peak mAP@50 (`best.pt`)** | **95** | **88.60%** (`0.88603`) | **89.71%** (`0.89712`) | **95.19%** (`0.95191`) | **66.95%** (`0.66948`) |
| **Peak mAP@50-95** | **124** | **85.94%** (`0.85937`) | **94.01%** (`0.94014`) | **93.91%** (`0.93913`) | **68.10%** (`0.68095`) |
| **Final Epoch** | **140** | **87.47%** (`0.87473`) | **94.00%** (`0.93999`) | **94.02%** (`0.94019`) | **67.05%** (`0.67048`) |

- **Validation Confusion Matrix:** **48** true-positive number plates detected vs. **4** missed (`FN`) and **8** background false positives (`FP`).

<p align="center">
  <img src="./Newtrainedmodel/number_plate_model/results.png" alt="YOLOv8s 140-Epoch Training Loss and mAP Curves" width="48%" />
  <img src="./Newtrainedmodel/number_plate_model/val_batch0_pred.jpg" alt="YOLOv8s Validation Batch Predictions" width="48%" />
</p>
<p align="center">
  <img src="./Newtrainedmodel/number_plate_model/confusion_matrix.png" alt="YOLOv8s Validation Confusion Matrix" width="48%" />
  <img src="./Newtrainedmodel/number_plate_model/BoxPR_curve.png" alt="YOLOv8s Precision-Recall Curve" width="48%" />
</p>

### 3. Detection, EasyOCR & `PlateTracker` Deduplication ([`python/detect_and_recognize.ipynb`](./python/detect_and_recognize.ipynb))
- **Multi-Frame Deduplication (`PlateTracker`):** Prevents duplicate toll billing across consecutive CCTV frames by fusing:
  - **Bounding-box IoU matching** (`IOU_THRESHOLD = 0.5`)
  - **OCR text similarity** (`SIMILARITY_THRESHOLD = 0.85`)
  - **8×8 perceptual image hashing** (`hash_sim > 0.8`)
  - **Configurable frame skipping** (`FRAME_SKIP = 5`) and confidence gating (`CONFIDENCE_THRESHOLD = 0.8`)
- **Streamlit Live App (`app.py`):** Interactive image upload & plate recognition web interface inside the notebook, exporting structured **CSV**, **JSON**, and cropped plate images (sample run archived in [`Results/20250820_121014_DetectRecognise/`](./Results/20250820_121014_DetectRecognise/): **1,783** raw frame detections / **1,202** non-empty OCR reads at **0.7775** avg confidence; tracked video run condensed detections into **121** unique plates).

---

## ⚙️ Cloud Backend & 5-Step Toll Decision Engine

Built with **Node.js**, **Express 5**, **MongoDB (Mongoose 8)**, and **Swagger + ReDoc OpenAPI** documentation ([`src/app.js`](./src/app.js)).

### Sequential 5-Step Decision Logic ([`src/controllers/tollController.js`](./src/controllers/tollController.js))

When `POST /api/toll/process` receives `{ tagId, boothId }` from the toll plaza edge:

| Step | Condition Evaluated | Status Returned | HTTP | Action Taken |
| :---: | :--- | :--- | :---: | :--- |
| **1** | `tagId` not found or unlinked to any vehicle | `E_CHALLAN` (`vehicle_not_registered`) | `404` | Logs transaction with `challanGenerated: true` |
| **2** | Linked `VehicleIot.active === false` | `E_CHALLAN` (`tag_inactive`) | `403` | Appends vehicle `tollHistory` & creates E-Challan |
| **3** | Haversine distance `(homeTown, booth.location) ≤ 20 km` | `SUCCESS` (`hometown_exempt`) | `200` | Grants ₹0 hometown exemption |
| **4** | `iotDevice.balance < booth.tollAmount` | `E_CHALLAN` (`insufficient_balance`) | `402` | Blocks deduction & generates E-Challan |
| **5** | All checks pass | `SUCCESS` (`paid`) | `200` | Deducts `booth.tollAmount`, updates balance & logs trip |

### Implemented REST API Endpoints

| Domain | Method & Route | Description |
| :--- | :--- | :--- |
| **Health & Docs** | `GET /health` · `GET /api-docs` · `GET /api-docs.json` | Health check and interactive ReDoc OpenAPI reference |
| **Toll Processing** | `POST /api/toll/process` | Execute the 5-step decision engine for `{ tagId, boothId }` |
| **Vehicles** | `GET /api/vehicles` · `POST /api/vehicles/register` | List all vehicles or register vehicle with GeoJSON `homeTownCoordinates` |
| | `GET /api/vehicles/plate/:plateNumber` · `GET /api/vehicles/:id` · `DELETE /api/vehicles/:id` | Lookup by plate/ID or delete vehicle and linked IoT tag |
| **Toll Booths** | `GET /api/booths` · `GET /api/booths/:id` · `POST /api/booths/create` | List booths, inspect booth, or create gantry with GeoJSON coords & fee |
| **IoT BLE Tags** | `GET /api/iot` · `GET /api/iot/:tagId` · `POST /api/iot/assign` | List tags, inspect tag, or link `tagId` to a registered `plateNumber` |
| | `PATCH /api/iot/recharge` · `GET /api/iot/:tagId/rechargeHistory` | Top up tag wallet balance & retrieve `Recharge` audit log |
| | `PATCH /api/iot/status` · `DELETE /api/iot/:tagId` | Remotely activate/deactivate BLE tag or unassign & delete |
| **Transactions** | `GET /api/transactions` · `GET /api/transactions/vehicle/:vehicleId` | Fetch all toll events or history for a specific vehicle |
| | `POST /api/transactions/:id/report` | Submit a transaction dispute (`DUPLICATE_CHARGE` / `NOT_PRESENT`) |
| **Disputes** | `GET /api/disputes` · `POST /api/disputes/:id/resolve` | List disputes (`?status=PENDING`) and resolve (`RESOLVED` / `DENIED`) |

---

## 🖥️ Toll Plaza Admin Dashboard

Located in [`toll-tax-dashboard-admin/`](./toll-tax-dashboard-admin/), the operator dashboard is built with **React 19**, **Vite 7**, **Tailwind CSS v4**, **React Router v7**, and **TanStack React Query v5**:

- **Dashboard Overview ([`Dashboard.jsx`](./toll-tax-dashboard-admin/src/pages/Dashboard.jsx)):** Live counts for total registered vehicles, active toll booths, and linked IoT tags.
- **Vehicles ([`Vehicles.jsx`](./toll-tax-dashboard-admin/src/pages/Vehicles.jsx)):** Register vehicles with GeoJSON hometown coordinates (`lon, lat`) for 20 km exemptions, copy plates/tags, or delete records.
- **Toll Booths ([`TollBooths.jsx`](./toll-tax-dashboard-admin/src/pages/TollBooths.jsx)):** Provision new toll gantries with geospatial coordinates and tariff rates.
- **IoT BLE Devices ([`IotDevices.jsx`](./toll-tax-dashboard-admin/src/pages/IotDevices.jsx)):** Assign ESP32 `tagId`s to plates, monitor balances, and toggle active/inactive status remotely.
- **Transactions ([`Transaction.jsx`](./toll-tax-dashboard-admin/src/pages/Transaction.jsx)):** Responsive desktop/mobile ledger showing `paid`, `hometown_exempt`, `insufficient_balance`, `tag_inactive`, and `vehicle_not_registered` events.
- **Disputes ([`Disputes.jsx`](./toll-tax-dashboard-admin/src/pages/Disputes.jsx)):** Operator review queue paired with [`DisputeResolutionModal.jsx`](./toll-tax-dashboard-admin/src/components/DisputeResolutionModal.jsx).

---

## 📁 Repository Structure

```text
ANPR-system/
├── server.js                          # Express server entrypoint (default PORT=8000)
├── package.json                       # Backend dependencies & scripts (Apache-2.0)
├── .env.example                       # Environment template (PORT, MONGO_URI, NGROK_AUTHTOKEN)
├── LICENSE                            # Apache License 2.0
├── Patent Application.jpeg            # Official inPASS Indian Patent record (Pub. 52/2025)
├── RFID VS BLUESP32.jpg               # Passive RFID vs. Active ESP32 BLE comparison diagram
├── Infographic_Daigram.jpg            # Highway 80 km/h + ANPR + E-Challan scenario diagram
├── BharatInnovators_PPT.pdf           # Hackathon pitch deck (Bharat Innovators)
│
├── src/                               # Node.js / Express 5 / Mongoose backend
│   ├── app.js                         # Express app, CORS, ReDoc Swagger UI & route mounting
│   ├── config/db.js                   # MongoDB connection handler
│   ├── controllers/                   # Toll 5-step engine, IoT, Vehicles, Booths, Disputes, Txns
│   ├── models/                        # Mongoose schemas (Vehicle, VehicleIot, TollBooth, Transaction, Recharge, Dispute, Users, TollTransaction)
│   └── routes/                        # OpenAPI-documented Express routers
│
├── python/                            # ANPR Computer Vision Notebooks
│   ├── preprocessing.ipynb            # Train/Valid/Test dataset splitter & YAML generator
│   ├── training.ipynb                 # YOLOv8s 140-epoch training pipeline
│   └── detect_and_recognize.ipynb     # YOLOv8s + EasyOCR + PlateTracker + Streamlit live app
│
├── Newtrainedmodel/
│   └── number_plate_model/            # Trained YOLOv8s weights (best.pt), args.yaml, results.csv & plots
│
├── Dataset/
│   └── car-number-plate/              # Custom labeled number-plate dataset (images, labels, YAML)
│
├── Results/
│   └── 20250820_121014_DetectRecognise/ # Archived ANPR CSV & JSON inference logs
│
└── toll-tax-dashboard-admin/          # React 19 + Vite 7 + Tailwind v4 Operator Dashboard
    ├── src/pages/                     # Dashboard, Vehicles, TollBooths, IotDevices, Transaction, Disputes
    ├── src/components/                # Sidebar, Header, Modal, DisputeResolutionModal
    ├── src/hooks/                     # TanStack React Query data-fetching hook
    └── src/services/                  # Mutation API service layer
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js `>= 18`** & `npm`
- **MongoDB** (Atlas or local instance)
- **Python `>= 3.10`** with `ultralytics`, `easyocr`, `opencv-python`, `streamlit`, `torch` (for ANPR inference)

### 1. Run the Backend Server

```bash
git clone https://github.com/mohit9998A/ANPR-system.git
cd ANPR-system
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI and PORT=8000
npm run dev
```

- API server starts on `http://localhost:8000`
- Interactive ReDoc API documentation: `http://localhost:8000/api-docs`
- Health endpoint: `http://localhost:8000/health`

### 2. Run the Admin Dashboard

```bash
cd toll-tax-dashboard-admin
npm install
npm run dev
```

> **Note:** Configure the API base URL in [`toll-tax-dashboard-admin/src/hooks/useFetch.js`](./toll-tax-dashboard-admin/src/hooks/useFetch.js) and [`toll-tax-dashboard-admin/src/services/apiService.js`](./toll-tax-dashboard-admin/src/services/apiService.js) to point to `http://localhost:8000/api` for local development.

### 3. Run YOLOv8s + EasyOCR ANPR Inference

Open [`python/detect_and_recognize.ipynb`](./python/detect_and_recognize.ipynb) in Google Colab or Jupyter, point `model_path` to `./Newtrainedmodel/number_plate_model/weights/best.pt`, install dependencies (`ultralytics`, `easyocr`, `streamlit`, `opencv-python-headless`), and run either:
- **Streamlit Web App** (upload vehicle images for live plate bounding-box + OCR output), or
- **`PlateTracker` Video Pipeline** (deduplicated multi-frame CCTV/gantry tracking exporting annotated video, CSV, and JSON).

---

## 📄 License

This project is licensed under the **Apache License, Version 2.0** — see the [`LICENSE`](./LICENSE) file for full details.

---

## 👨‍💻 Inventor, Author & Acknowledgements

- **Mohit Dutta** — *Project Creator, Hardware/Edge Lead & Patent Co-Inventor*
  - GitHub: [@mohit9998A](https://github.com/mohit9998A)
  - LinkedIn: [linkedin.com/in/mohitdutta2024](https://www.linkedin.com/in/mohitdutta2024) · [Hardware Demo Video Post](https://www.linkedin.com/posts/mohitduttaai_ai-machinelearning-deeplearning-ugcPost-7362124866050797570-Zj4d/)
  - Email: `24MCI10147@cuchd.in`
- **Sachin Chawla** — *Patent Co-Inventor* (Department of Computer Applications, Chandigarh University)
- **Kislay Raj** — *Backend & Admin Dashboard Contributor* (Node.js/MongoDB server & React Admin UI)
- **Applicant Institution:** **Chandigarh University**, Mohali, Punjab – 140413, India

<div align="center">
  <sub>Built with pride by <strong>Mohit Dutta</strong> · Team Bharat Innovators · Patented Smart Toll & ANPR Technology</sub>
</div>
