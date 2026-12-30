<?php

declare(strict_types=1);

namespace App\Controller;

use App\Entity\Item;
use App\Form\ItemType;
use App\Repository\ItemRepository;
use App\Service\ItemManager;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * CRUD générique. Contrôleur mince : HTTP + formulaire + rendu,
 * la persistance est déléguée à ItemManager.
 * Écritures derrière l'authentification (security.yaml du projet).
 */
#[Route('/items', name: 'item_')]
class ItemController extends AbstractController
{
    #[Route('', name: 'index', methods: ['GET'])]
    public function index(Request $request, ItemRepository $items): Response
    {
        $result = $items->paginate(
            $request->query->getInt('page', 1),
            $request->query->getInt('perPage', 20),
        );

        return $this->render('item/index.html.twig', $result);
    }

    #[Route('/new', name: 'new', methods: ['GET', 'POST'])]
    public function new(Request $request, ItemManager $manager): Response
    {
        $item = new Item();
        $form = $this->createForm(ItemType::class, $item);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $manager->save($item);
            $this->addFlash('success', 'Item créé.');

            return $this->redirectToRoute('item_show', ['id' => $item->getId()]);
        }

        return $this->render('item/form.html.twig', [
            'form' => $form,
            'title' => 'Nouvel item',
        ]);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function show(Item $item): Response
    {
        return $this->render('item/show.html.twig', ['item' => $item]);
    }

    #[Route('/{id}/edit', name: 'edit', methods: ['GET', 'POST'], requirements: ['id' => '\d+'])]
    public function edit(Request $request, Item $item, ItemManager $manager): Response
    {
        $form = $this->createForm(ItemType::class, $item);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $manager->save($item);
            $this->addFlash('success', 'Item mis à jour.');

            return $this->redirectToRoute('item_show', ['id' => $item->getId()]);
        }

        return $this->render('item/form.html.twig', [
            'form' => $form,
            'title' => 'Modifier l’item',
        ]);
    }

    #[Route('/{id}/delete', name: 'delete', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function delete(Request $request, Item $item, ItemManager $manager): Response
    {
        // Suppression en POST + jeton CSRF, jamais en GET.
        if (!$this->isCsrfTokenValid(
            'delete-item-'.$item->getId(),
            (string) $request->request->get('_token'),
        )) {
            throw $this->createAccessDeniedException('Jeton CSRF invalide.');
        }

        $manager->delete($item);
        $this->addFlash('success', 'Item supprimé.');

        return $this->redirectToRoute('item_index');
    }
}
