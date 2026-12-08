from django.contrib import admin
from .models import Foto, Event, Feedback


@admin.register(Foto)
class FotoAdmin(admin.ModelAdmin):
    list_display = ("title",)
    search_fields = ("title",)


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("event_name", "event_year", "event_type", "event_view")
    list_filter = ("event_view", "event_type", "event_year")
    search_fields = ("event_name", "event_description")
    date_hierarchy = "event_date1"
    ordering = ("-event_year",)


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "formatted_created_at")
    search_fields = ("name", "phone")
    readonly_fields = ("created_at",)

    @admin.display(description="Дата заявки", ordering="created_at")
    def formatted_created_at(self, obj):
        return obj.created_at.strftime("%d-%m-%Y %H:%M") if obj.created_at else "—"


admin.site.site_title = "Админ-панель сайта Беговой Туризм"
admin.site.site_header = "Админ-панель сайта Беговой Туризм"
