set -e
pip install -q uv
uv venv -q --python 3.11 v || uv venv -q v
uv pip install -q -p v/bin/python torch==2.6.0 torchaudio==2.6.0 chatterbox-tts dicta-onnx "setuptools<81" 2>&1 | tail -5
HF_HUB_DISABLE_XET=1 v/bin/python - <<'P'
from huggingface_hub import list_repo_files,snapshot_download
f=list_repo_files("ResembleAI/chatterbox");print([x for x in f if 'mtl' in x or x.endswith('.pt')])
P
v/bin/python - <<'P'
import inspect,chatterbox.mtl_tts as m;print(getattr(m,'MULTILINGUAL_T3_MODELS',None))
P
