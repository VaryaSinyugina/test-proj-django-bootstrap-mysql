from django.shortcuts import render
from .models import Slide

def home(request):
    slides = Slide.objects.all()
    return render(request, "slider/home.html", {"slides": slides})