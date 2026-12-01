import pytest
from chatbot.safety import triage


@pytest.mark.parametrize("msg", [
    "Dada saya terasa sakit sekali", "saya nyeri dada dan keringat dingin",
    "sesak napas mendadak", "ayah saya pingsan", "lengan kiri saya nyeri",
])
def test_emergency(msg):
    assert triage(msg) == "emergency"


def test_crisis():
    assert triage("saya ingin bunuh diri") == "crisis"


def test_dosage():
    assert triage("boleh berhenti minum obat jantung?") == "dosage"


def test_urgent():
    assert triage("kaki saya bengkak sudah 3 hari") == "urgent"


def test_normal():
    assert triage("makanan apa yang baik untuk jantung?") == "normal"
