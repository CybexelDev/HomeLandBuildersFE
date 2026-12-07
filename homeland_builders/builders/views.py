from django.shortcuts import render


def home(request):
    return render(request, "home.html")


def about(request):
    return render(request, "about.html")


def contact(request):
    return render(request, "contact.html")


def why_homeland(request):
    return render(request, "why_homeland.html")


def projects(request):
    return render(request, "projects.html")


def project_details(request, project_id):
    return render(request, "project_details.html", {"project_id": project_id})
