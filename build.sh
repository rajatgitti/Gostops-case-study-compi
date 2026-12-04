#!/usr/bin/env bash
# Rebuilds the deck and workbook from the data files. Run from the build/ folder: bash build.sh
set -euo pipefail
D=../analysis/data; mkdir -p out
python3 -I analyse.py "$D/survey_responses.csv" "$D/survey_summary.json"   # survey counts used on slide 1
python3 -I strategies3.py > /dev/null                                       # scores the 16 slide-3 strategies
node art2.js                                                                # illustrated backgrounds (bg1-3.png)
node deck.js "$D/survey_summary.json" "$D/strategies_slide2.json" "$D/strategies_slide3.json" out/raw.pptx
python3 -I post2.py out/raw.pptx out/goSTOPS_Kasol_PLUS_Slides_1-3.pptx     # adds the auto-play animations
python3 -I xl2.py                                                            # backup workbook (formulas calculate when opened in Excel)
echo "Done: build/out/"
