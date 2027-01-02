g(){ curl -sSfL --retry 4 --retry-delay 50 --retry-all-errors -C - -o "$2" "https://huggingface.co/$1" && echo ok $2; }
B=ResembleAI/chatterbox/resolve/main
for f in ve.pt conds.pt grapheme_mtl_merged_expanded_v1.json Cangjie5_TC.json s3gen.pt s3gen_v3.pt t3_mtl23ls_v3.safetensors; do g $B/$f m/$f; done
B=deepdml/faster-whisper-large-v3-turbo-ct2/resolve/main
for f in config.json model.bin tokenizer.json vocabulary.json preprocessor_config.json; do g $B/$f w/$f; done
echo DONE
