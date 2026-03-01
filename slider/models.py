from django.db import models
from filer.fields.image import FilerImageField

class Slide(models.Model):
    title = models.CharField("Название", max_length=255)
    image = FilerImageField(verbose_name="Изображение", on_delete=models.CASCADE, related_name="slides")
    order = models.PositiveIntegerField("Порядок", default=0)

    class Meta:
        verbose_name = "Слайд"
        verbose_name_plural = "Слайды"
        ordering = ["order"]

    def __str__(self):
        return self.title