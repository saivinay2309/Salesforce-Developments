"""Run with Python 3, PyQt5 and Node. Add --capture to regenerate the gallery."""
import sys,json,subprocess
from pathlib import Path
from PyQt5.QtWidgets import QApplication,QWidget,QVBoxLayout,QHBoxLayout,QLabel,QPushButton,QComboBox,QLineEdit
from PyQt5.QtCore import Qt
root=Path(__file__).resolve().parent
rows=json.loads((root/'scenarios.json').read_text())
app=QApplication([])
w=QWidget()
w.setWindowTitle('Salesforce Developments')
w.resize(1220,720)
w.setStyleSheet('''QWidget{font: 20px "DejaVu Sans";color:#173354;background:#f0f5fa}
QPushButton,QLineEdit,QComboBox{background:white;border:1px solid #bbcadc;border-radius:8px;padding:12px}
QPushButton{color:#14559a;font-size:17px}''')
layout=QVBoxLayout(w)
layout.setContentsMargins(46,30,46,30)
layout.setSpacing(15)
def label(parent,text='',style=''):
 a=QLabel(text)
 a.setTextFormat(Qt.PlainText)
 a.setWordWrap(True)
 a.setStyleSheet('background:transparent;'+style)
 parent.addWidget(a)
 return a
def group(parent,color):
 a=QWidget()
 a.setObjectName('panel')
 a.setStyleSheet('QWidget#panel{background:'+color+';border-radius:15px}')
 parent.addWidget(a,1)
 l=QVBoxLayout(a)
 l.setContentsMargins(25,22,25,22)
 return l
top=QHBoxLayout()
layout.addLayout(top)
label(top,'Salesforce Developments','font-size:26px;font-weight:bold')
picker=QComboBox()
picker.addItems([f'{i:02}   /   {r[0]}' for i,r in enumerate(rows,1)])
top.addWidget(picker)
tag='font-size:15px;color:#087468;font-weight:bold;letter-spacing:2px'
label(layout,'SERVICE PORTFOLIO     /     OFFLINE DEMO',tag)
title=label(layout,'','font-size:40px;font-weight:bold')
goal=label(layout)
panels=QHBoxLayout()
panels.setSpacing(18)
layout.addLayout(panels,3)
left=group(panels,'white')
caption=label(left)
field=QLineEdit()
left.addWidget(field)
btns=QHBoxLayout()
left.addLayout(btns)
other=QPushButton('Try alternate input')
reset=QPushButton('Reset')
btns.addWidget(other)
btns.addWidget(reset)
right=group(panels,'#d8f4eb')
label(right,'RESULT',tag)
result=label(right,'','font-size:28px;font-weight:bold')
detail=label(right,'','font-size:18px')
bottom=group(layout,'white')
label(bottom,'IMPLEMENTATION NOTES',tag)
note=label(bottom,'','font-size:18px')
label(layout,'Hari Mohan Sai Vinay Mavuri     /     Fictional data     /     No records changed','font-size:16px;color:#465f76')
def run():
 output=subprocess.check_output(['node',str(root/'run.mjs'),str(picker.currentIndex()+1),field.text()],text=True)
 a,b=json.loads(output)
 result.setText(a)
 detail.setText(b)
def show(i):
 r=rows[i]
 title.setText(r[0])
 caption.setText(r[1])
 goal.setText(r[4])
 note.setText(r[5])
 field.setText(r[2])
 run()
picker.currentIndexChanged.connect(show)
field.textChanged.connect(run)
other.clicked.connect(lambda:field.setText(rows[picker.currentIndex()][3]))
reset.clicked.connect(lambda:show(picker.currentIndex()))
show(0)
w.show()
if '--capture' in sys.argv:
 outcomes=[]
 for i,r in enumerate(rows):
  picker.setCurrentIndex(i)
  app.processEvents()
  assert w.grab().save(str(root.parent/'screenshots'/f'{i+1:02}.png'))
  first=result.text()
  other.click()
  assert field.text()==r[3]
  outcomes.append([first,result.text()])
  reset.click()
  assert field.text()==r[2] and result.text()==first
 print(json.dumps(outcomes))
else:
 sys.exit(app.exec_())
