from tastypie.resources import ModelResource
from api.models import Noteclass NoteResource(ModelResource):
class Meta:
        queryset = Note.objects.all()
        resource_name = 'note'