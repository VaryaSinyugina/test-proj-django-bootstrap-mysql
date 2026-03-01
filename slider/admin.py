from django.contrib import admin
from .models import Slide
from django.utils.html import format_html
from adminsortable2.admin import SortableAdminMixin

@admin.register(Slide)
class SlideAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ("preview", "title", "order")
    readonly_fields = ("preview",)

    def preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="120" />', obj.image.url)
        return "-"
    preview.short_description = "Превью"