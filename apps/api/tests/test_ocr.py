from types import SimpleNamespace

import pytest

import dz23_api.ocr as ocr
from dz23_api.ocr import OcrUnavailable, TesseractOcrEngine, parse_tesseract_tsv


def test_parse_tesseract_tsv_returns_text_confidence_and_boxes():
    payload = (
        "level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext\n"
        "5\t1\t1\t1\t1\t1\t10\t20\t30\t40\t80.0\tpetição\n"
        "5\t1\t1\t1\t1\t2\t45\t20\t20\t40\t60.0\tinicial\n"
    )

    result = parse_tesseract_tsv(payload)

    assert result.text == "petição inicial"
    assert result.confidence == 0.7
    assert result.boxes[0].left == 10
    assert result.boxes[1].width == 20


def test_tesseract_requires_absolute_configured_binary(tmp_path):
    image = tmp_path / "pagina.png"
    image.write_bytes(b"imagem sintetica")

    with pytest.raises(OcrUnavailable, match="caminho absoluto"):
        TesseractOcrEngine("tesseract").recognize(image)


def test_tesseract_invocation_is_bounded_and_does_not_use_shell(tmp_path, monkeypatch):
    image = tmp_path / "pagina.png"
    image.write_bytes(b"imagem sintetica")
    calls = []
    payload = (
        b"level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext\n"
        b"5\t1\t1\t1\t1\t1\t0\t0\t10\t10\t91.0\tlei\n"
    )

    def fake_run(args, **kwargs):
        calls.append((args, kwargs))
        return SimpleNamespace(returncode=0, stdout=payload)

    monkeypatch.setattr(ocr.subprocess, "run", fake_run)

    binary = str(tmp_path / "tesseract.exe")
    result = TesseractOcrEngine(binary, timeout_seconds=7).recognize(image)

    assert result.text == "lei"
    assert calls[0][0] == [binary, str(image), "stdout", "--psm", "3", "tsv"]
    assert calls[0][1]["shell"] is False
    assert calls[0][1]["timeout"] == 7
    assert calls[0][1]["cwd"] == image.parent


def test_tesseract_rejects_output_above_limit(tmp_path, monkeypatch):
    image = tmp_path / "pagina.png"
    image.write_bytes(b"imagem sintetica")
    monkeypatch.setattr(
        ocr.subprocess,
        "run",
        lambda *args, **kwargs: SimpleNamespace(returncode=0, stdout=b"12345"),
    )

    with pytest.raises(OcrUnavailable, match="limite configurado"):
        TesseractOcrEngine(str(tmp_path / "tesseract.exe"), max_output_bytes=4).recognize(image)
