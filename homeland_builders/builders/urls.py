from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("contact/", views.contact, name="contact"),
    path("why_homeland/", views.why_homeland, name="why_homeland"),
    path("projects/", views.projects, name="projects"),
    path("projects/<slug:project_id>/", views.project_details, name="project_details"),
]
